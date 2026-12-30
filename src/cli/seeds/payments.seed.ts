import { Logger } from "@nestjs/common";
import { Payments, PaymentStatus } from "../../entitets/entities/Payments";
import { DataSource } from "typeorm";
import { seedReport } from "./seed-confs/seed.report";

const logger = new Logger("PaymentsSeeder");

const payments = [
    {
        userId: 7,
        orderId: 2,
        amount: "100",
        descriptions: "Payment for order 2",
        paymentDate: new Date(),
        status: PaymentStatus.COMPLETED,
        note: "Payment for order 2",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        userId: 7,
        orderId: 3,
        amount: "200",
        descriptions: "Payment for order 3",
        paymentDate: new Date(),
        status: PaymentStatus.COMPLETED,
        note: "Payment for order 3",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        userId: 7,
        orderId: 4,
        amount: "300",
        descriptions: "Payment for order 4",
        paymentDate: new Date(),
        status: PaymentStatus.COMPLETED,
        note: "Payment for order 4",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
];


export async function seedPayments(dataSource: DataSource): Promise<void> {
    const repository = dataSource.getRepository(Payments);
    for(const payment of payments) {
        const existing = await repository.findOne({ where: { orderId: payment.orderId }});
        if(existing) {
            continue;
        }
        const saved = await repository.save(payment);
        logger.log(`Payment ${saved.id} created`);
    }
    seedReport("Payment seeded successfully");
}
