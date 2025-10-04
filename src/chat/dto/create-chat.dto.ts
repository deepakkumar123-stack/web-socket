import {
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateChatDto {
  @IsNotEmpty()
  @IsString()
  creatorId: string; // User ID of the creator

  @IsArray()
  @IsString({ each: true })
  participantIds: string[]; // IDs of participants including creator

  @IsOptional()
  @IsString()
  name?: string; // Optional group chat name

  @IsOptional()
  @IsString()
  avatar?: string; // Optional group avatar

  @IsBoolean()
  @IsOptional() // optional if you want default to false
  isGroup?: boolean = false;

  @IsOptional()
  @IsString()
  lastMessageId?: string; // Optional reference to last message
}
