import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Post()
    create(@Body() createUserDto: { id: string; name: string }) {
        return this.usersService.create(createUserDto.id, createUserDto.name);
    }

    @Get()
    findAll() {
        return this.usersService.findAll();
    }

    @Patch(':id/suspend')
    suspend(@Param('id') id: string) {
        return this.usersService.suspend(id);
    }

    @Patch(':id/activate')
    activate(@Param('id') id: string) {
        return this.usersService.activate(id);
    }
}
