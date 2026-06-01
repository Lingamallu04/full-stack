/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './Schemas/user.schema';
import { Model } from 'mongoose';
import { CreateUserDto } from './Dto/create-user.dto';
import { UpdateUserDto } from './Dto/update-user.dto';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { }

    async create(createUserDto: CreateUserDto): Promise<User> {
        const createdUser = new this.userModel(createUserDto);
        return createdUser.save();
    }

    async findAllData(search?: string, city?: string): Promise<User[]> {
        let allUsers = await this.userModel.find().exec();
        // Filter by search term (if provided)
        if (search && search.trim()) {
            const searchLower = search.toLowerCase();
            allUsers = allUsers.filter(user =>
                user.name.toLowerCase().includes(searchLower) ||
                user.email.toLowerCase().includes(searchLower)
            );
        }

        // Filter by city (if provided)
        if (city && city.trim()) {
            allUsers = allUsers.filter(user => (user.city).toLowerCase() === city.toLowerCase());
            // console.log("✅ After city filter:", allUsers, "users");
        }

        return allUsers;
    }

    async findOne(id: string): Promise<User | null> {
        return this.userModel.findById(id).exec();
    }

    async update(id: string, user: UpdateUserDto): Promise<User | null> {
        return this.userModel.findByIdAndUpdate(id, user, { new: true }).exec();
    }

    async delete(id: string): Promise<any> {
        const deletedItem = await this.userModel.findByIdAndDelete(id).exec();
        return { message: "User deleted successfully", deletedItem: deletedItem }
    }

    async getUniqueCities(): Promise<string[]> {
        const cities = await this.userModel.distinct('city').exec();
        return cities.sort();
    }
}
