import { PartialType } from '@nestjs/mapped-types';
import { CreateChatDto } from './create-chat.dto';
import { IsOptional, IsString } from 'class-validator';

export class UpdateChatDto extends PartialType(CreateChatDto) {
  @IsOptional()
  @IsString()
  lastMessageId?: string;
}
