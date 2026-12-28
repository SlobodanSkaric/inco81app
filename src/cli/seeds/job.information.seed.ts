import { Logger } from "@nestjs/common";
import { Users } from "../../entitets/entities/Users";
import { DataSource } from "typeorm";
import { JobInformations } from "../../entitets/entities/JobInformations";
import { seedReport } from "./seed-confs/seed.report";

const logger = new Logger("JobInformationSeeder");

const jobInformations = [
    {
        jobTitle: "Job Title 1",
        companyName: "Company Name 1",
        location: "Location 1",
        startDate: new Date(),
        endDate: new Date(),
        jobDescription: "Job Description 1",
        user: { userId: 1 } as Users,
    },
    {
        jobTitle: "Job Title 2",
        companyName: "Company Name 2",
        location: "Location 2",
        startDate: new Date(),
        endDate: new Date(),
        jobDescription: "Job Description 2",
        user: { userId: 4 } as Users,
    },
    {
        jobTitle: "Job Title 3",
        companyName: "Company Name 3",
        location: "Location 3",
        startDate: new Date(),
        endDate: new Date(),
        jobDescription: "Job Description 3",
        user: { userId: 7 } as Users,
    },
];

export async function seedJobInformations(dataSource: DataSource) {
    const repository = dataSource.getRepository(JobInformations);
    for(const jobInformation of jobInformations) {
        const existing = await repository.findOne({ where: { companyName: jobInformation.companyName }});
        if(existing) {
            continue;
        }
        await repository.save(jobInformation);
        logger.log(`Job Information ${jobInformation.jobTitle} - ${jobInformation.companyName} - ${jobInformation.location} - ${jobInformation.startDate} - ${jobInformation.endDate} - ${jobInformation.jobDescription} for user ${jobInformation.user.userId} created`);
    }
    seedReport("Job Informations seeded successfully");
}