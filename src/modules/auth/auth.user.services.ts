import { Injectable } from "@nestjs/common";
import { UserService } from "../user/user.service";
import { Users } from "src/entitets/entities/Users";
import { Role } from "../../common/enums/role.enum";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Customers } from "../../entitets/entities/Customers";

@Injectable()
export class AuthUserServices{
    constructor(
        private readonly userServices: UserService,
        @InjectRepository(Users) private readonly usersRepository: Repository<Users>,
        @InjectRepository(Customers) private readonly customersRepository: Repository<Customers>,
    ){}

    async getCredentialsUserByEmail(email: string):Promise<Users |  null>{
        const user = await this.usersRepository.createQueryBuilder("users")
        .where("users.email = :email", { email: email.trim().toLowerCase() })
        .addSelect("users.password")
        .getOne();

        if(user) return user as Users | null;

        return null;
    }

    async getCredentialsCustomersByEmail(email: string):Promise<Customers |  null>{
        const customers = await this.customersRepository.createQueryBuilder("customers")
        .where("customers.contactEmail = :email", { email: email.trim().toLowerCase() })
        .addSelect("customers.password")
        .getOne();

        if(customers) return customers as Customers | null;

        return null;
    }


    async findByIdAndRole(id: number, role: Role): Promise<Users | null>{
        const user = await this.userServices.findUserById(id);

        return user && user.role === role ? user : null;
    }
}