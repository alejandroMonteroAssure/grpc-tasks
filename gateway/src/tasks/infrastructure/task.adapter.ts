import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { ITaskServicePort } from '../domain/task.repository';
import { Task } from '../domain/task.entity';
import { TASK_SERVICE_NAME, TaskServiceClient } from './proto/task.pb';
import { CreateTaskDto } from '../application/create-task.dto';

@Injectable()
export class TaskGrpcAdapter implements ITaskServicePort, OnModuleInit {
    private taskServiceClient: TaskServiceClient;

    constructor(
        @Inject('TASK_PACKAGE')
        private clientGrpc: ClientGrpc
    ) {}

    onModuleInit() {
        this.taskServiceClient = this.clientGrpc.getService<TaskServiceClient>(TASK_SERVICE_NAME);
    }

    async createTask(createTaskDto: CreateTaskDto): Promise<Task> {
        const protoTask = await firstValueFrom(
            this.taskServiceClient.createTask(createTaskDto)
        );
        return protoTask;
    }

    async findAllTasks(): Promise<Task[]> {
        const response = await firstValueFrom(
            this.taskServiceClient.getTasks({})
        );
        const tasks = response.tasks || [];
        return tasks;
    }

    async completeTask(taskId: number): Promise<Task> {
        const response = await firstValueFrom(
            this.taskServiceClient.completeTask({ id: taskId })
        );
        return response;
    }
}