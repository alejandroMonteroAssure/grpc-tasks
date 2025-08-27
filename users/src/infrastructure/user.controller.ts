import { Controller } from "@nestjs/common";
import { GrpcMethod, RpcException } from "@nestjs/microservices";
import { CreateUserUseCase } from "src/application/create-user.usecase";
import { FindAllUsersUseCase } from "src/application/find-all-users.usecase";
import { FindUserByIdUseCase } from "src/application/find-user.usecase";
import {
    type CreateUserRequest,
    type GetUserByIdRequest,
    USER_SERVICE_NAME,
} from "src/infrastructure/proto/user.pb";

@Controller()
export class UsersController {
    constructor(
        private readonly createUserUseCase: CreateUserUseCase,
        private readonly findAllUsersUseCase: FindAllUsersUseCase,
        private readonly findUserByIdUseCase: FindUserByIdUseCase,
    ) {}

    @GrpcMethod(USER_SERVICE_NAME, 'createUser')
    async createUser(data: CreateUserRequest) {
        try {
            const user = await this.createUserUseCase.execute(data);
            return user;
        } catch (error) {
            throw new RpcException(error.message);
        }
    }

    @GrpcMethod(USER_SERVICE_NAME, 'getUsers')
    async getUsers() {
        try {
            const users = await this.findAllUsersUseCase.execute();
            return { users };
        } catch (error) {
            throw new RpcException(error.message);
        }
    }

    @GrpcMethod(USER_SERVICE_NAME, 'getUserById')
    async getUserById(data: GetUserByIdRequest) {
        console.log(`Hola soy el users microservice, recibí esta data: ${data.id}`)
        try {
            const user = await this.findUserByIdUseCase.execute(data.id);
            console.log(user);
            return { user };
        } catch (error) {
            throw new RpcException(error.message);
        }
    }
}