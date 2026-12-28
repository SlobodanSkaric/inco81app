import { DataSource } from "typeorm";
import { Vacations } from "../../entitets/entities/Vacations";
import { Logger } from "@nestjs/common";
import { Users } from "../../entitets/entities/Users";
import { seedReport } from "./seed-confs/seed.report";

const logger = new Logger("VactionsSeeder");
logger.log("Seeding vactions...");


const vactions = [
    {
        vacation_start: new Date(),
        vacation_end: new Date(),
        reason: "Vacation",
        status: 1,
        created_at: new Date(),
        admin_comment: "Some admin comment",
        user_comment: "Some user comment",
        user: { userId: 1 } as Users,
    },
    {
        vacation_start: new Date(),
        vacation_end: new Date(),
        reason: "Vacation",
        status: 1,
        created_at: new Date(),
        admin_comment: "Administartor approved the vacation",
        user_comment: "User approved the vacation",
        user: { userId: 4 } as Users,
    },
    {
        vacation_start: new Date(),
        vacation_end: new Date(),
        reason: "Vacation",
        status: 1,
        created_at: new Date(),
        admin_comment: "Administartor rejected the vacation",
        user_comment: "User rejected the vacation",
        user: { userId: 7 } as Users,
    },
];

export async function seedVactions(dataSource: DataSource) {
    const repository = dataSource.getRepository(Vacations);

    for(const vs of vactions) {
        const existing = await repository.findOne({ where: { user_comment: vs.user_comment, admin_comment: vs.admin_comment }})
        if(existing) {
            continue;
        }
        await repository.save(vs);
        logger.log(`Vaction ${vs.vacation_start} - ${vs.vacation_end} for user ${vs.user.userId} created`);
    }
    seedReport("Vactions seeded successfully");
}