import {
  IsNotEmpty,
  IsArray,
  IsEnum,
  IsOptional,
  IsString,
} from 'class-validator';
import { Types } from 'mongoose';

export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  VIDEO = 'video',
  FILE = 'file',
}

export class CreateMessageDto {
  @IsNotEmpty()
  chatRoomId: Types.ObjectId; // ID of the chat room

  @IsNotEmpty()
  senderId: Types.ObjectId; // ID of the sender

  @IsNotEmpty()
  @IsString()
  content: string; // Message content

  @IsOptional()
  @IsEnum(MessageType)
  type?: MessageType = MessageType.TEXT; // Default type is text

  @IsArray()
  participantIds: Types.ObjectId[]; // IDs of all participants for broadcasting
}
