import { CreateTaskDto } from "src/application/create-task.dto";
import { Task } from "./task.entity";

export const ITaskRepository = Symbol('ITaskRepository');

export interface ITaskRepository {
    save(task: CreateTaskDto): Promise<Task>;
    findAll(): Promise<Task[]>;
    findById(id: number): Promise<Task | null>;
    completeTask(id: number): Promise<Task | null>;
}