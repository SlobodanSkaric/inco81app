import { Logger } from "@nestjs/common";
import { DataSource } from "typeorm";
import { Items } from "../../entitets/entities/Items";
import { seedReport } from "./seed-confs/seed.report";

const logger = new Logger("ItemsSeeder");

const items = [
    {
        itemName: "Item sample 1",
        price: 100,
        stockQuantity: 100,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        itemName: "Item sample 2",
        price: 200,
        stockQuantity: 200,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        itemName: "Item sample 3",
        price: 300,
        stockQuantity: 300,
        createdAt: new Date(),
        updatedAt: new Date(),
    }
];

export async function seedItems(dataSource: DataSource) {
    const repository = dataSource.getRepository(Items);
    for(const item of items) {
        const existing = await repository.findOne({ where: { itemName: item.itemName }});
        if(existing) {
            continue;
        }
        await repository.save(item);
        logger.log(`Item ${item.itemName} - ${item.price} - ${item.stockQuantity} created`);
    }
    seedReport("Items seeded successfully");
}