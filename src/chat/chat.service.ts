import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';
import { ChatRoom, ChatRoomDocument } from './schema/chatroom.schema';

@Injectable()
export class ChatService {
  constructor(
    @InjectModel(ChatRoom.name)
    private readonly chatModel: Model<ChatRoomDocument>,
  ) {}

  // Create chat (handles 1:1 uniqueness)
  async createOrGetChat(createChatDto: CreateChatDto): Promise<ChatRoom> {
    // 1:1 chat check
    if (!createChatDto.isGroup && createChatDto.participantIds.length === 2) {
      const existingChat = await this.chatModel
        .findOne({
          isGroup: false,
          participantIds: { $all: createChatDto.participantIds, $size: 2 },
        })
        .populate('lastMessageId');

      if (existingChat) {
        return existingChat; // return existing 1:1 chat
      }
    }

    // Otherwise, create a new chat
    const chat = new this.chatModel(createChatDto);
    return chat.save();
  }

  // Get all chats of a user
  async findByUser(userId: string): Promise<ChatRoom[]> {
    return this.chatModel
      .find({ participantIds: userId })
      .populate('lastMessageId')
      .sort({ updatedAt: -1 })
      .exec();
  }

  // Get chat by ID
  async findById(chatId: string): Promise<ChatRoom> {
    const chat = await this.chatModel
      .findById(chatId)
      .populate('lastMessageId');
    if (!chat) throw new NotFoundException('Chat not found');
    return chat;
  }

  // Update chat (like updating lastMessageId)
  async update(chatId: string, updateDto: UpdateChatDto): Promise<ChatRoom> {
    const chat = await this.chatModel.findByIdAndUpdate(chatId, updateDto, {
      new: true,
    });
    if (!chat) throw new NotFoundException('Chat not found');
    return chat;
  }

  // Delete chat
  async remove(chatId: string): Promise<ChatRoom> {
    const chat = await this.chatModel.findByIdAndDelete(chatId);
    if (!chat) throw new NotFoundException('Chat not found');
    return chat;
  }
}
