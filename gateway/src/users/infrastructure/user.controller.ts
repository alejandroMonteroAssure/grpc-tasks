import { Controller, Post, Body, Inject, Get } from '@nestjs/common';
import { IUserServicePort } from '../domain/user.repository';
import { CreateUserDto } from '../application/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(
    @Inject(IUserServicePort) private readonly userService: IUserServicePort,
  ) {}

  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }

  @Get()
  findAllUsers() {
    return this.userService.findAllUsers();
  }
}