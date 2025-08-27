import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserOrmEntity } from './infrastructure/user.typeorm.entity';
import { UsersController } from './infrastructure/user.controller';
import { CreateUserUseCase } from './application/create-user.usecase';
import { FindAllUsersUseCase } from './application/find-all-users.usecase';
import { IUserRepository } from './domain/user.repository';
import { UserTypeOrmRepository } from './infrastructure/user.typeorm.repository';
import { FindUserByIdUseCase } from './application/find-user.usecase';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'mysecretpassword',
      database: 'msdb1',
      entities: [UserOrmEntity],
      autoLoadEntities: true,
      synchronize: true,
    }),
    TypeOrmModule.forFeature([UserOrmEntity]),
  ],
  controllers: [UsersController],
  providers: [
    CreateUserUseCase,
    FindAllUsersUseCase,
    FindUserByIdUseCase,
    { provide: IUserRepository, useClass: UserTypeOrmRepository },
  ],
})
export class AppModule {}
