import { Inject, Injectable } from "@nestjs/common";
import { IUserRepository } from "../domain/user.repository";
import { User } from "src/domain/user.entity";

@Injectable()
export class FindAllUsersUseCase {
    constructor(
        @Inject(IUserRepository) private readonly userRepository: IUserRepository
    )
    {}

    async execute(): Promise<User[]> {
        const existingUsers = await this.userRepository.findAll();
        return existingUsers;
    }
}