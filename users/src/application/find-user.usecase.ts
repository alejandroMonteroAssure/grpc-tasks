import { Inject, Injectable } from "@nestjs/common";
import { IUserRepository } from "../domain/user.repository";
import { User } from "src/domain/user.entity";
import { status as GrpcStatus } from "grpc";
import { RpcException } from "@nestjs/microservices";

@Injectable()
export class FindUserByIdUseCase {
    constructor(
        @Inject(IUserRepository) private readonly userRepository: IUserRepository
    )
    {}

    async execute(id: number): Promise<User | null> {
        const existingUser = await this.userRepository.findById(id);
        if (!existingUser) {
            throw new RpcException({
                code: GrpcStatus.NOT_FOUND,
                message: `User with ID ${id} not found.`,
            });
        }
        return existingUser;
    }
}