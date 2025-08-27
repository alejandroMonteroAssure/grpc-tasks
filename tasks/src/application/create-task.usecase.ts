import { Inject, Injectable } from "@nestjs/common";
import { RpcException } from "@nestjs/microservices";
import { ITaskRepository } from "src/domain/task.repository";
import { IUserRepository } from "src/domain/user.repository";
import { Task } from "src/domain/task.entity";
import { CreateTaskDto } from "./create-task.dto";
import { status as GrpcStatus } from "grpc";

@Injectable()
export class CreateTaskUseCase {
    constructor(
        @Inject(ITaskRepository) private readonly taskRepository: ITaskRepository,
        @Inject(IUserRepository) private readonly userRepository: IUserRepository
    ) {}

    async execute(data: CreateTaskDto): Promise<Task> {
        console.log(data);
        const userExists = await this.userRepository.doesUserExist(data.createdBy);
        if (!userExists) {
            throw new RpcException({
                code: GrpcStatus.NOT_FOUND,
                message: `User with ID ${data.createdBy} not found.`,
            });
        }
        return this.taskRepository.save(data);
    }
}