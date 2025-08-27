import { CreateUserDto } from "src/application/create-user.dto";
import { User } from "src/domain/user.entity";

export const IUserRepository = Symbol('IUserRepository');
export interface IUserRepository {
    save(user: CreateUserDto): Promise<User>;
    findAll(): Promise<User[]>;
    findByEmail(email: string): Promise<User | null>;
    findById(id: number): Promise<User | null>;
}