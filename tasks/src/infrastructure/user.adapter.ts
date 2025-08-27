import { Injectable, Inject, OnModuleInit } from "@nestjs/common";
import { type ClientGrpc } from "@nestjs/microservices";
import { first, firstValueFrom } from "rxjs";
import { IUserRepository } from "src/domain/user.repository";
import { UserServiceClient, USER_SERVICE_NAME } from "./proto/user.pb";

@Injectable()
export class UserGrpcAdapter implements IUserRepository, OnModuleInit {
    private userServiceClient: UserServiceClient;

    constructor(
        @Inject('USER_PACKAGE')
        private clientGrpc: ClientGrpc
    ) {}

    onModuleInit() {
        this.userServiceClient = this.clientGrpc.getService<UserServiceClient>(USER_SERVICE_NAME);
    }

    async doesUserExist(id: number): Promise<boolean> {
    try {
        console.log(`He recibido este id ${id} en el adapter para usuarios, soy microservices tasks`);
        const response = await firstValueFrom(this.userServiceClient.getUserById({ id }));
        return !!response?.user?.id;

    } catch (error) {
        return false;
    }
}
}