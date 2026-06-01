/* eslint-disable prettier/prettier */
import { Body, Controller, Post, Query, Get, Param, Delete, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './Dto/create-user.dto';
import { User } from './Schemas/user.schema';
import { UpdateUserDto } from './Dto/update-user.dto';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) { }

    @Get('health-check')
    healthCheck() {
        return { status: "Backend is running", timestamp: new Date() };
    }

    @Post('create')
    async createUser(@Body() createUserDto: CreateUserDto) {
        return this.usersService.create(createUserDto)
    }

    @Get()
    findAll(@Query('search') search?: string, @Query('city') city?: string) {
        return this.usersService.findAllData(search, city);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.usersService.findOne(id)
    }

    @Delete('delete/:id')
    deleteOne(@Param('id') id: string) {
        return this.usersService.delete(id)
    }

    @Put('update/:id')
    updateOne(@Param('id') id: string, @Body() updateUsetDto: UpdateUserDto) {
        return this.usersService.update(id, updateUsetDto)
    }

    @Get('cities/list')
    async getCities() {
        return this.usersService.getUniqueCities();
    }
}
