import { Logger } from "@nestjs/common";
import { AppDataSource } from "../../../../ormconfig";
import { seedVactions } from "../vactions.seed";
import { seedItems } from "../items.seed";
import { seedJobInformations } from "../job.information.seed";
import { printReports } from "./seed.report";
import { seedCustomers } from "../customers.seed";
import { seedOrders } from "../orders.seed";
import { seedOrderItems } from "../order.items.seed";
import { seedPayments } from "../payments.seed";
import { seedSuperPrices } from "../super.prices.seed";
import { seedTimeOfWork } from "../time.of.work.seed";

const logger = new Logger("Seeder");
logger.log("Seeding data...");

async function run(): Promise<void> {
    if(process.env.NODE_ENV === "production" && process.env.ALLOW_SEED !== "true") {
        logger.error("Seeding is not allowed in production");
        process.exit(1);
    }

    await AppDataSource.initialize();
    const queryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try{
        await seedVactions(AppDataSource);
        await seedItems(AppDataSource);
        await seedJobInformations(AppDataSource);
        await seedCustomers(AppDataSource);
        await seedOrders(AppDataSource);
        await seedOrderItems(AppDataSource);
        await seedPayments(AppDataSource);
        await seedSuperPrices(AppDataSource);
        await seedTimeOfWork(AppDataSource);
        await queryRunner.commitTransaction();
        printReports();
    }catch(error){
        await queryRunner.rollbackTransaction();
        logger.error(error);
        process.exit(1);
    }finally{
        await queryRunner.release();
        await AppDataSource.destroy();
    }
}

run().catch((error) => {
    logger.error(error);
    process.exit(1);
});