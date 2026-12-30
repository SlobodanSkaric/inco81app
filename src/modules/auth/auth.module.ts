import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from 'src/entitets/entities/Users';
import { AdministratorModule } from 'src/modules/administrator/administrator.module';
import { UserModule } from 'src/modules/user/user.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';
import { SuperadministratorModule } from 'src/modules/superadministrator/superadministrator.module';
import { JwtRefreshStrategy } from './jwt.refresh.strategy';
import { TimeOfWorke } from 'src/entitets/entities/TimeOfWorke';
import { AuthUserServices } from './auth.user.services';
import { CustomersModule } from '../customers/customers.module';
import { Customers } from 'src/entitets/entities/Customers';
import { LoginAttemptsService } from './login.attempts.service';
import { RedisModule } from '../redis/redis.module';
import { RefreshSessionService } from './refresh.session.service';
import { AuthSessionsListener } from './auth.sessions.listener';
import { JwtAuthGuards } from './jwtAuthGuards';

@Module({
  controllers: [AuthController],
  providers: [AuthService, ConfigService, JwtStrategy, JwtRefreshStrategy, AuthUserServices, LoginAttemptsService, RefreshSessionService, AuthSessionsListener, JwtAuthGuards],
  exports: [JwtAuthGuards, AuthService],
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        secret: config.get<string>('SECRET_TOKEN_KEY'),
        signOptions: { expiresIn: '15m' },
      }),
    }),
    TypeOrmModule.forFeature([Users,  TimeOfWorke,Customers]),
    AdministratorModule,
    UserModule,
    SuperadministratorModule,
    CustomersModule,
    RedisModule
  ]
})
export class AuthModule {}
