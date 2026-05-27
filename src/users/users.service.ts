import { Injectable } from '@nestjs/common';
import { User } from './users.controller';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [];
  create(user: CreateUserDto) {
    this.users.push({
      id: this.users.length + 1,
      name: user.name,
      email: user.email,
      age: user.age,
    });

    return this.users;
  }
}
