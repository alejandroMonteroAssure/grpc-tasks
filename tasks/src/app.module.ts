import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskOrmEntity } from './infrastructure/task.typeorm.entity';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { TaskController } from './infrastructure/task.controller';
import { CompleteTaskUseCase } from './application/complete-task.usecase';
import { FindAllTasksUseCase } from './application/find-all-tasks.usecase';
import { CreateTaskUseCase } from './application/create-task.usecase';
import { ITaskRepository } from './domain/task.repository';
import { TaskTypeOrmRepository } from './infrastructure/task.typeorm.repository';
import { IUserRepository } from './domain/user.repository';
import { UserGrpcAdapter } from './infrastructure/user.adapter';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'mysecretpassword',
      database: 'msdb2',
      entities: [TaskOrmEntity],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([TaskOrmEntity]),
    ClientsModule.register([
      {
        name: 'USER_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'user',
          protoPath: join(__dirname, 'infrastructure/user.proto'),
          url: '0.0.0.0:50051',
        },
      },
    ]),
  ],
  controllers: [TaskController],
  providers: [
    CreateTaskUseCase,
    FindAllTasksUseCase,
    CompleteTaskUseCase,
    {provide: ITaskRepository, useClass: TaskTypeOrmRepository},
    {provide: IUserRepository, useClass: UserGrpcAdapter}
  ],
})
export class AppModule {}
