import { Logger } from "@nestjs/common";
import { DataSource } from "typeorm";
import { SuperPrices } from "../../entitets/entities/SuperPrices";
import { seedReport } from "./seed-confs/seed.report";

const logger = new Logger("SuperPricesSeeder");

const superPrices = [
    {
        priceName: "Super Price 1",
        priceValue: 100,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        priceName: "Super Price 2",
        priceValue: 200,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        priceName: "Super Price 3",
        priceValue: 300,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
];


export async function seedSuperPrices(dataSource: DataSource): Promise<void> {
    const repository = dataSource.getRepository(SuperPrices);
    for(const superPrice of superPrices) {
        const existing = await repository.findOne({ where: { priceName: superPrice.priceName }});
        if(existing) {
            continue;
        }
        const saved = await repository.save(superPrice);
        logger.log(`SuperPrice ${saved.superPricesId} created`);
    }
    seedReport("SuperPrice seeded successfully");
}
