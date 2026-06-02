import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.model';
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
@Injectable()
export class UsersService {
  private users: User[] = [];

  addUser(name: string, email: string, age: number) {
    const id = Math.random().toString(16).slice(2);

    const newUser = new User(id, name, email, age);

    this.users.push(newUser);

    return id;
  }

  getUsers() {
    return [...this.users];
  }

  getUser(id: string) {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return { ...user };
  }

  updateUser(
    id: string,
    userData: { name?: string; email?: string; age?: number },
  ) {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (userData.name !== undefined) {
      user.name = userData.name;
    }

    if (userData.email !== undefined) {
      user.email = userData.email;
    }

    if (userData.age !== undefined) {
      user.age = userData.age;
    }

    return user;
  }

  removeUser(id: string) {
    const userIndex = this.users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
      throw new NotFoundException('User not found');
    }

    this.users.splice(userIndex, 1);
  }

  searchUsers(name: string) {
    return this.users.filter((user) =>
      user.name.toLowerCase().includes(name.toLowerCase()),
    );
  }
}
