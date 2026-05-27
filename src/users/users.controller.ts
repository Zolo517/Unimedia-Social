import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

 export type User = {
  id: number;
  name: string;
  email: string;
  age?: number;
};

@Controller('users')
export class UsersController {
  constructor(private readonly usersService : UsersService){}

  @Post()
  createUser(@Body() user: CreateUserDto) {
   const users = this.usersService.create(user)
   return users
  }

  @Get()
  getAll() {
    // return this.users;
  }

  @Patch()
  updateUser(@Body() body: User) {
    const { id } = body;
    // this.users;
  }

  @Delete()
  deleteUser(@Body() body: User) {}
}
