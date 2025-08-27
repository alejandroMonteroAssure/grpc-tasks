import { Inject, Injectable } from "@nestjs/common";
import { RpcException } from '@nestjs/microservices';
import { User } from "src/domain/user.entity";
import { IUserRepository } from "src/domain/user.repository";
import { CreateUserDto } from "./create-user.dto";
import { status as GrpcStatus } from "grpc";

@Injectable()
export class CreateUserUseCase {
    constructor(
        @Inject(IUserRepository) private readonly userRepository: IUserRepository
    )
    {}

    async execute(data: CreateUserDto): Promise<User> {
        const existingUser = await this.userRepository.findByEmail(data.email);
        if (existingUser) {
            throw new RpcException({
                code: GrpcStatus.ALREADY_EXISTS,
                message: `User with that email already exists.`,
            });
        }
        return this.userRepository.save(data);
    }
}