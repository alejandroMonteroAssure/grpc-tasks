import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from '@nestjs/typeorm';
import { ITaskRepository } from "src/domain/task.repository";
import { TaskOrmEntity } from "./task.typeorm.entity";
import { Task } from "src/domain/task.entity";
import { CreateTaskDto } from "src/application/create-task.dto";

@Injectable()
export class TaskTypeOrmRepository implements ITaskRepository {
    constructor(
        @InjectRepository(TaskOrmEntity)
        private readonly taskRepo: Repository<TaskOrmEntity>
    ) {}

    async save(task: CreateTaskDto): Promise<Task> {
        const taskEntity = this.taskRepo.create(task);
        const savedTask = await this.taskRepo.save(taskEntity);
        return savedTask;
    }

    async findAll(): Promise<Task[]> {
        const tasks = await this.taskRepo.find();
        return tasks;
    }

    async findById(id: number): Promise<Task | null> {
        const task = await this.taskRepo.findOne({ where: { id } });
        return task ? task : null;
    }

    async completeTask(id: number): Promise<Task | null> {
        const task = await this.taskRepo.findOne({ where: { id } });
        if (!task) {
            return null;
        }
        task.completed = true;
        return this.taskRepo.save(task);
    }
}