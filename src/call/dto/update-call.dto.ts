import { PartialType } from '@nestjs/mapped-types';
import { CreateCallDto } from './create-call.dto';
import { IsEnum, IsOptional } from 'class-validator';

export class UpdateCallDto extends PartialType(CreateCallDto) {
  @IsOptional()
  @IsEnum(['initiated', 'connected', 'missed', 'declined', 'ended'])
  status?: string;
}
