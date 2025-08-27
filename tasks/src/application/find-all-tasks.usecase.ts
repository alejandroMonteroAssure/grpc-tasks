import { Inject, Injectable } from "@nestjs/common";
import { ITaskRepository } from "src/domain/task.repository";
import { Task } from "src/domain/task.entity";

@Injectable()
export class FindAllTasksUseCase {
    constructor(
        @Inject(ITaskRepository) private readonly taskRepository: ITaskRepository,
    ) {}

    async execute(): Promise<Task[]> {
        return this.taskRepository.findAll();
    }
}