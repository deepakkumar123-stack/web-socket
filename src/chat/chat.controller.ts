import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ChatService } from './chat.service';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';

@Controller('chats')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  // Create 1:1 or group chat
  @Post()
  async createChat(@Body() createChatDto: CreateChatDto) {
    return this.chatService.createOrGetChat(createChatDto);
  }

  // Get all chats for a user
  @Get('user/:userId')
  async findByUser(@Param('userId') userId: string) {
    return this.chatService.findByUser(userId);
  }

  // Get single chat by ID
  @Get(':id')
  async findById(@Param('id') chatId: string) {
    return this.chatService.findById(chatId);
  }

  // Update chat (e.g., lastMessageId)
  @Patch(':id')
  async update(@Param('id') chatId: string, @Body() updateDto: UpdateChatDto) {
    return this.chatService.update(chatId, updateDto);
  }

  // Delete chat
  @Delete(':id')
  async remove(@Param('id') chatId: string) {
    return this.chatService.remove(chatId);
  }
}
