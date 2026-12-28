import { Logger } from "@nestjs/common";

const logger = new Logger("SeedReport");

const reports: string[] = []

export  function seedReport(report: string): void {
    reports.push(report);
}

export function printReports(): void {
    logger.log("Seed Reports:");
    for(const report of reports) {
        logger.log(`- ${report}`);
    }
}