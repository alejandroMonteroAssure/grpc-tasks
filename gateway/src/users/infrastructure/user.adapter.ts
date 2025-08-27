import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { IUserServicePort } from '../domain/user.repository';
import { CreateUserDto } from '../application/create-user.dto';
import { User } from 'src/users/domain/user.entity';
import { USER_SERVICE_NAME, UserServiceClient } from './proto/user.pb';
@Injectable()
export class UserGrpcAdapter implements IUserServicePort, OnModuleInit {
    private userServiceClient: UserServiceClient;
    constructor(
      @Inject('USER_PACKAGE')
      private clientGrpc: ClientGrpc
    ) {}

    onModuleInit() {
      this.userServiceClient = this.clientGrpc.getService<UserServiceClient>(USER_SERVICE_NAME);
    }

    async createUser(createUserDto: CreateUserDto): Promise<User> {
      const response = await firstValueFrom(
        this.userServiceClient.createUser(createUserDto)
      );
      return response;
    }

    async findAllUsers(): Promise<User[]> {
      const response = await firstValueFrom(
        this.userServiceClient.getUsers({})
      );
      return response.users;
    }
}