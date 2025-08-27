import { CreateTaskDto } from "../application/create-task.dto";
import { Task } from "./task.entity";

export const ITaskServicePort = Symbol('ITaskServicePort');
export interface ITaskServicePort {
    createTask(createTaskDto: CreateTaskDto): Promise<Task>;
    findAllTasks(): Promise<Task[]>;
    completeTask(taskId: number): Promise<Task>;
}