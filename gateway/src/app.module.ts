import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { UsersController } from './users/infrastructure/user.controller';
import { IUserServicePort } from './users/domain/user.repository';
import { UserGrpcAdapter } from './users/infrastructure/user.adapter';
import { TasksController } from './tasks/infrastructure/tasks.controller';
import { ITaskServicePort } from './tasks/domain/task.repository';
import { TaskGrpcAdapter } from './tasks/infrastructure/task.adapter';


@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USER_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'user',
          protoPath: join(__dirname, 'users/infrastructure/user.proto'),
          url: 'localhost:50051',
        },
      },
      {
        name: 'TASK_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'task',
          protoPath: join(__dirname, 'tasks/infrastructure/task.proto'),
          url: 'localhost:50052',
        },
      },
    ]),
  ],
  controllers: [UsersController, TasksController],
  providers: [
    {
      provide: IUserServicePort,
      useClass: UserGrpcAdapter
    },
    {
      provide: ITaskServicePort,
      useClass: TaskGrpcAdapter
    }
  ],
})
export class AppModule {}
