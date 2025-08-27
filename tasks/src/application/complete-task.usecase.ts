import { Inject, Injectable } from "@nestjs/common";
import { ITaskRepository } from "src/domain/task.repository";
import { Task } from "src/domain/task.entity";
import { RpcException } from "@nestjs/microservices";
import { status as GrpcStatus } from "grpc";

@Injectable()
export class CompleteTaskUseCase {
    constructor(
        @Inject(ITaskRepository) private readonly taskRepository: ITaskRepository,
    ) {}

    async execute(id: number): Promise<Task | null> {
        const task = await this.taskRepository.findById(id);
        if (!task) {
            throw new RpcException({
                code: GrpcStatus.NOT_FOUND,
                message: `Task with ID ${id} not found.`,
            });
        }

        if (task.completed) {
            throw new RpcException({
                code: GrpcStatus.FAILED_PRECONDITION,
                message: `Task with ID ${id} has already been completed.`,
            });
        }

        return this.taskRepository.completeTask(id);
    }
}