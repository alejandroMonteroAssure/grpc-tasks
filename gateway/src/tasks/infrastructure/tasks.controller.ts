import { Controller, Post, Get, Patch, Param, Body, Inject, ParseIntPipe } from '@nestjs/common';
import { ITaskServicePort } from '../domain/task.repository';
import { CreateTaskDto } from '../application/create-task.dto';

@Controller('tasks')
export class TasksController {
    constructor(
        @Inject(ITaskServicePort)
        private readonly taskService: ITaskServicePort,
    ) {}

    @Post()
    createTask(@Body() createTaskDto: CreateTaskDto) {
        return this.taskService.createTask(createTaskDto);
    }

    @Get()
    findAllTasks() {
        return this.taskService.findAllTasks();
    }

    @Patch(':id/complete')
    completeTask(@Param('id', ParseIntPipe) taskId: number) {
        return this.taskService.completeTask(taskId);
    }
}