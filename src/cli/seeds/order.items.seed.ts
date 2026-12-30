import { Logger } from "@nestjs/common";
import { Orders } from "../../entitets/entities/Orders";
import { Items } from "../../entitets/entities/Items";
import { DataSource } from "typeorm";
import { OrderItems } from "../../entitets/entities/OrderItems";
import { seedReport } from "./seed-confs/seed.report";

const logger = new Logger("OrderItemsSeeder");

const orderItems = [
    {        
        quantity: 1,
        price: "100",
        createdAt: new Date(),
        updatedAt: new Date(),
        orders: { orderId: 2 } as Orders,
        items: { itemId: 2 } as Items,
    },
    {
        quantity: 2,
        price: "200",
        createdAt: new Date(),
        updatedAt: new Date(),
        orders: { orderId: 3 } as Orders,
        items: { itemId: 3 } as Items,
    },
    {
        quantity: 3,
        price: "300",
        createdAt: new Date(),
        updatedAt: new Date(),
        orders: { orderId: 4 } as Orders,
        items: { itemId: 4 } as Items,
    },
];

export async function seedOrderItems(dataSource: DataSource): Promise<void> {
    const repository = dataSource.getRepository(OrderItems);
    for(const orderItem of orderItems) {
        const existing = await repository.findOne({ where: { orders: orderItem.orders, items: orderItem.items }});
        if(existing) {
            continue;
        }
        const saved = await repository.save(orderItem);
        logger.log(`OrderItem ${saved.orderItemId} created`);
    }
    seedReport("OrderItem seeded successfully");
}