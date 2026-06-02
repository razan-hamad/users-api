import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getUsers() {
    return this.usersService.getUsers();
  }

  @Post()
  addUser(
    @Body('name') name: string,
    @Body('email') email: string,
    @Body('age') age: number,
  ) {
    const id = this.usersService.addUser(name, email, age);

    return {
      id,
    };
  }

  @Get(':id')
  getUser(@Param('id') id: string) {
    return this.usersService.getUser(id);
  }

  @Patch(':id')
  updateUser(
    @Param('id') id: string,
    @Body() userData: { name?: string; email?: string; age?: number },
  ) {
    return this.usersService.updateUser(id, userData);
  }

  @Delete(':id')
  removeUser(@Param('id') id: string) {
    this.usersService.removeUser(id);

    return {
      message: 'User deleted successfully',
    };
  }

  @Get('search')
  searchUsers(@Query('name') name: string) {
    return this.usersService.searchUsers(name);
  }
}
