/* eslint-disable prettier/prettier */
import { IsString, IsNumber, IsEmail } from "class-validator";

export class CreateUserDto{
    @IsString()
    name!: string;

    @IsEmail()
    email!: string;

    @IsString()
    city!: string;

    @IsNumber()
    age!: number;

}