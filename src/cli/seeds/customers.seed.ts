import { Logger } from "@nestjs/common";
import { Role } from "../../common/enums/role.enum";
import * as bcrypt from "bcrypt";
import { DataSource } from "typeorm";
import { Customers } from "../../entitets/entities/Customers";
import { seedReport } from "./seed-confs/seed.report";

const logger = new Logger("CustomersSeeder");

const customers = [
    {
        customerName: "John Doe",
        password: bcrypt.hashSync("customer123", 10),
        isActive: true,
        role: Role.CUSTOMER,
        contactEmail: "john.doe@example.com",
        phoneNumber: "1234567890",
        address: "123 Main St, Anytown, USA",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        customerName: "Jane Doe",
        password: bcrypt.hashSync("customer123", 10),
        isActive: true,
        role: Role.CUSTOMER,
        contactEmail: "jane.doe@example.com",
        phoneNumber: "1234567890",
        address: "123 Main St, Anytown, USA",
        createdAt: new Date(),
        updatedAt: new Date(),  
    },
    {
        customerName: "Jim Doe",
        password: bcrypt.hashSync("customer123", 10),
        isActive: true,
        role: Role.CUSTOMER,
        contactEmail: "jim.doe@example.com",
        phoneNumber: "1234567890",
        address: "123 Main St, Anytown, USA",
        createdAt: new Date(),
        updatedAt: new Date(),
    },  
];

export async function seedCustomers(dataSource: DataSource) {
    const repository = dataSource.getRepository(Customers);
    for(const customer of customers) {
        const existing = await repository.findOne({ where: { contactEmail: customer.contactEmail }});
        if(existing) {
            continue;
        }
        await repository.save(customer);
        logger.log(`Customer ${customer.customerName} created`);
    }
    seedReport("Customer seeded successfully");
}