import { PartialType } from '@nestjs/mapped-types';
import { CreateMessageDto, MessageType } from './create-message.dto';
import { IsOptional, IsBoolean, IsEnum, IsString } from 'class-validator';

export class UpdateMessageDto extends PartialType(CreateMessageDto) {
  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsEnum(MessageType)
  type?: MessageType;

  @IsOptional()
  @IsBoolean()
  deleted?: boolean; // soft delete for sender

  @IsOptional()
  @IsBoolean()
  revoked?: boolean; // delete for everyone
}
