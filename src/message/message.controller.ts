import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { MessageService } from './message.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';

@Controller('message')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Post()
  async create(@Body() createMessageDto: CreateMessageDto) {
    return this.messageService.create(createMessageDto);
  }

  @Get('chat/:chatRoomId')
  async findByChatRoom(@Param('chatRoomId') chatRoomId: string) {
    return this.messageService.findByChatRoom(chatRoomId);
  }
  @Patch(':id/read/:userId')
  async markAsRead(
    @Param('id') messageId: string,
    @Param('userId') userId: string,
  ) {
    return this.messageService.markAsRead(messageId, userId);
  }

  @Patch(':id')
  async update(
    @Param('id') messageId: string,
    @Body() updateDto: UpdateMessageDto,
  ) {
    return this.messageService.update(messageId, updateDto);
  }

  @Delete(':id')
  async remove(@Param('id') messageId: string) {
    return this.messageService.remove(messageId);
  }
}
