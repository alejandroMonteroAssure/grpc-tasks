import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { IUserRepository } from "../domain/user.repository";
import { User } from "src/domain/user.entity";
import { UserOrmEntity } from "./user.typeorm.entity";
import { CreateUserDto } from "src/application/create-user.dto";

@Injectable()
export class UserTypeOrmRepository implements IUserRepository {
    constructor(
        @InjectRepository(UserOrmEntity)
        private readonly userRepo: Repository<UserOrmEntity>
    ) {}

    async save(user: CreateUserDto): Promise<User> {
        const userEntity = this.userRepo.create(user);
        const savedUser = await this.userRepo.save(userEntity);
        return savedUser;
    }

    async findAll(): Promise<User[]> {
        const users = await this.userRepo.find();
        return users;
    }

    async findByEmail(email: string): Promise<User | null> {
        const user = await this.userRepo.findOne({ where: { email } });
        return user ? user : null;
    }

    async findById(id: number): Promise<User | null> {
        const user = await this.userRepo.findOne({ where: { id } });
        return user ? user : null;
    }
}