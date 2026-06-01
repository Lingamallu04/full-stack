/* eslint-disable prettier/prettier */
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema()
export class User {
  @Prop({ type: String, required: true })
  name!: string;

  @Prop({ required: true, unique: true })
  email!: string;

  @Prop()
  city!: string;

  @Prop()
  age!: number;
}

export const UserSchema = SchemaFactory.createForClass(User);