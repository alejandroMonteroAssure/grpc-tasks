import { User } from "src/domain/user.entity";

export type CreateUserDto = Omit<User, 'id' | 'createdAt'>;