import { HttpException, HttpStatus, Injectable, Logger } from "@nestjs/common";
import { RedisService } from "../redis/redis.service";

export type LoginScope = "users" | "customers";

@Injectable()
export class LoginAttemptsService {
    private readonly logger = new Logger(LoginAttemptsService.name);

    private readonly pairMaxAttempts = 5;
    private readonly pairLockSeconds = 15 * 60;

    private readonly ipMaxAttempts = 50;
    private readonly ipLockSeconds = 60 * 60;

    private readonly emailMaxAttempts = 100;
    private readonly emailLockSeconds = 60 * 60;
    private readonly emailSlowdownThreshold = 3;
    private readonly emailSlowdownMs = 1500;

    constructor(
        private readonly redisService: RedisService
    ){}

    private normalizeEmail(email: string): string {
        return email.trim().toLowerCase();
    }

    private keyPair(scope: LoginScope, email: string, ip: string): string {
        return `login:fail:pair:${scope}:${this.normalizeEmail(email)}:${ip}`;
    }

    private keyIp(ip: string): string {
        return `login:fail:ip:${ip}`;
    }

    private keyEmail(email: string): string {
        return `login:fail:email:${this.normalizeEmail(email)}`;
    }

    private async sleep(ms: number): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, ms));
    }

    async assetorsNotLocked(scope: LoginScope, email: string, ip: string): Promise<void> {
       const [pairAttempts, ipAttempts, emailAttempts] = await Promise.all([
             this.redisService.increment(this.keyPair(scope, email, ip), this.pairLockSeconds),
             this.redisService.increment(this.keyIp(ip), this.ipLockSeconds),
             this.redisService.increment(this.keyEmail(email), this.emailLockSeconds)
       ])

       if(pairAttempts > this.pairMaxAttempts || ipAttempts > this.ipMaxAttempts || emailAttempts > this.emailMaxAttempts){
            if(emailAttempts > this.emailMaxAttempts){
                this.logger.warn(`Email lockout for ${scope}:${this.normalizeEmail(email)} (${emailAttempts})`);
            }

            throw new HttpException("Too many login attempts. Try again later", HttpStatus.TOO_MANY_REQUESTS);
       }

       if (emailAttempts >= this.emailSlowdownThreshold) {
           await this.sleep(this.emailSlowdownMs);
       }
    }

    /**
     * Clears pair + email counters after a successful login.
     * Intentionally does NOT clear the shared IP counter — resetting IP on every
     * successful login would let one valid account dilute a brute-force lockout.
     */
    async resetFailures(scope: LoginScope, email: string, _ip: string): Promise<void> {
        await Promise.all([
            this.redisService.delete(this.keyPair(scope, email, _ip)),
            this.redisService.delete(this.keyEmail(email)),
        ]);
    }
    
}
