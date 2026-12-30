import { Logger } from "@nestjs/common";
import { DataSource } from "typeorm";
import { TimeOfWorke } from "../../entitets/entities/TimeOfWorke";
import { seedReport } from "./seed-confs/seed.report";

const logger = new Logger("TimeOfWorkSeeder");

const timeOfWorks = [
    {
        dateAndTime: new Date(),
        checkedIn: new Date(),
        checkedOut: new Date(),
        status: 0,
        userId: 7,
        openUserId: 7,
    },
    {
        dateAndTime: new Date(),
        checkedIn: new Date(),
        checkedOut: new Date(),
        status: 0,
        userId: 7,
        openUserId: 7,
    },
    {
        dateAndTime: new Date(),
        checkedIn: new Date(),
        checkedOut: new Date(),
        status: 0,
        userId: 7,
        openUserId: 7,
    },
];

export async function seedTimeOfWork(dataSource: DataSource): Promise<void> {
    const repository = dataSource.getRepository(TimeOfWorke);
    for(const timeOfWork of timeOfWorks) {
        const existing = await repository.findOne({ where: { dateAndTime: timeOfWork.dateAndTime }});
        if(existing) {
            continue;
        }
        const saved = await repository.save(timeOfWork);
        logger.log(`TimeOfWork ${saved.timeOfWorkeId} created`);
    }
    seedReport("TimeOfWork seeded successfully");
}