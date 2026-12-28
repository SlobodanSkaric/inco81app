import { Logger } from "@nestjs/common";
import { Customers } from "../../entitets/entities/Customers";
import { DataSource } from "typeorm";
import { Orders } from "../../entitets/entities/Orders";
import { seedReport } from "./seed-confs/seed.report";

const logger = new Logger("OrdersSeeder");

const orders = [
    {
        customers: { customerId: 2 } as Customers,
        orderStatus: "pending",
        paymentmethod: "cards" as const,
        paymentStatus: "unpaid" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        customers: { customerId: 3 } as Customers,
        orderStatus: "pending",
        paymentmethod: "cards" as const,
        paymentStatus: "unpaid" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        customers: { customerId: 4 } as Customers,
        orderStatus: "pending",
        paymentmethod: "cards" as const,
        paymentStatus: "unpaid" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
];

export async function seedOrders(dataSource: DataSource): Promise<void> {
    const repository = dataSource.getRepository(Orders);
    for(const order of orders) {
        const existing = await repository.findOne({ where: { customers: order.customers }});
        if(existing) {
            continue;
        }
        const saved = await repository.save(order);
        logger.log(`Order ${saved.orderId} created`);
    }
    seedReport("Order seeded successfully");
}
