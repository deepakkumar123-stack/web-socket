import {
  IsNotEmpty,
  IsArray,
  IsEnum,
  IsOptional,
  IsString,
  IsBoolean,
} from 'class-validator';
import { Types } from 'mongoose';

export enum CallType {
  AUDIO = 'audio',
  VIDEO = 'video',
}

export enum CallStatus {
  INITIATED = 'initiated',
  CONNECTED = 'connected',
  MISSED = 'missed',
  DECLINED = 'declined',
  ENDED = 'ended',
}

export class CreateCallDto {
  @IsNotEmpty()
  @IsString()
  callerId: Types.ObjectId;

  @IsArray()
  @IsString({ each: true })
  participantIds: Types.ObjectId[];

  @IsNotEmpty()
  @IsEnum(CallType)
  type: CallType;

  @IsBoolean()
  isGroup: boolean;

  @IsOptional()
  @IsString()
  chatRoomId?: Types.ObjectId; // optional, link to chat
}
