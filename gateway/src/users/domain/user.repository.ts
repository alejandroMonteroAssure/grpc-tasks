import { CreateUserDto } from "../application/create-user.dto";
import { User } from "./user.entity";
export const IUserServicePort = Symbol('IUserServicePort');
export interface IUserServicePort {
    createUser(createUserDto: CreateUserDto): Promise<User>;
    findAllUsers(): Promise<User[]>;
}