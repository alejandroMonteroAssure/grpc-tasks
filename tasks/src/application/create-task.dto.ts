import { Task } from "src/domain/task.entity";

export type CreateTaskDto = Omit<Task, 'id' | 'completed'>;