import { Logger } from "@nestjs/common";
import { DataSource } from "typeorm";
import { TimeOfWorke } from "../../entitets/entities/TimeOfWorke";
import { seedReport } from "./seed-confs/seed.report";
import { Users } from "../../entitets/entities/Users";

const logger = new Logger("TimeOfWorkSeeder");

const timeOfWorks = [
    {
        dateAndTime: new Date("2026-12-30T08:00:00"),
        checked_in: new Date("2026-12-30T08:00:00"),
        checked_out: new Date("2026-12-30T17:00:00"),
        status: 0,
        user: { userId: 1 } as Users,
    },
    {
        dateAndTime: new Date("2026-12-30T08:00:00"),
        checked_in: new Date("2026-12-30T08:00:00"),
        checked_out: new Date("2026-12-30T17:00:00"),
        status: 0,
        user: { userId: 4 } as Users,
    },
    {
        dateAndTime: new Date("2026-12-30T08:00:00"),
        checked_in: new Date("2026-12-30T08:00:00"),
        checked_out: new Date("2026-12-30T17:00:00"),
        status: 0,
        user: { userId: 7 } as Users,
    },
];

export async function seedTimeOfWork(dataSource: DataSource): Promise<void> {
    const repository = dataSource.getRepository(TimeOfWorke);
    for(const timeOfWork of timeOfWorks) {
        const existing = await repository.findOne({ where: { user: { userId: timeOfWork.user.userId } }});
        if(existing) {
            continue;
        }
        const saved = await repository.save(timeOfWork);
        logger.log(`TimeOfWork ${saved.timeOfWorkeId} created`);
    }
    seedReport("TimeOfWork seeded successfully");
}