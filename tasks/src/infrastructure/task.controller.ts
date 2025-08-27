import { Controller } from "@nestjs/common";
import { GrpcMethod } from "@nestjs/microservices";
import { CreateTaskUseCase } from "src/application/create-task.usecase";
import { FindAllTasksUseCase } from "src/application/find-all-tasks.usecase";
import { CompleteTaskUseCase } from "src/application/complete-task.usecase";
import { type CreateTaskRequest, TASK_SERVICE_NAME, type CompleteTaskRequest } from "./proto/task.pb";


@Controller()
export class TaskController {
    constructor(
        private readonly createTaskUseCase: CreateTaskUseCase,
        private readonly findAllTasksUseCase: FindAllTasksUseCase,
        private readonly completeTaskUseCase: CompleteTaskUseCase,
    ) {}

    @GrpcMethod(TASK_SERVICE_NAME, 'createTask')
    async createTask(data: CreateTaskRequest) {
        const task = await this.createTaskUseCase.execute(data);
        return task;
    }

    @GrpcMethod(TASK_SERVICE_NAME, 'getTasks')
    async getTasks() {
        const tasks = await this.findAllTasksUseCase.execute();
        return { tasks };
    }

    @GrpcMethod(TASK_SERVICE_NAME, 'completeTask')
    async completeTask(data: CompleteTaskRequest) {
        const task = await this.completeTaskUseCase.execute(data.id);
        return task;
    }
}