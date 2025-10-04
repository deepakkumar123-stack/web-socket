import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Message, MessageDocument } from './schema/message.schema';
import { Model, Types } from 'mongoose';

@Injectable()
export class MessageService {
  constructor(
    @InjectModel(Message.name)
    private readonly messageModel: Model<MessageDocument>,
  ) {}

  // Create a new message
  async create(createMessageDto: CreateMessageDto): Promise<Message> {
    const message = new this.messageModel({
      ...createMessageDto,
      sentAt: new Date(),
    });
    return message.save();
  }

  // Get messages by chatRoomId
  async findByChatRoom(chatRoomId: string): Promise<Message[]> {
    return this.messageModel
      .find({ chatRoomId, deleted: false })
      .populate('senderId', '-password')
      .sort({ sentAt: 1 })
      .exec();
  }

  // Mark message as read by user
  async markAsRead(messageId: string, userId: string): Promise<Message> {
    const message = await this.messageModel.findById(messageId);
    if (!message) throw new NotFoundException('Message not found');

    if (!message.readBy.includes(userId as any)) {
      message.readBy.push(new Types.ObjectId(userId));
      await message.save();
    }

    return message;
  }

  // Update message (edit / soft delete / revoke)
  async update(
    messageId: string,
    updateDto: UpdateMessageDto,
  ): Promise<Message> {
    const message = await this.messageModel.findByIdAndUpdate(
      messageId,
      updateDto,
      { new: true },
    );

    if (!message) throw new NotFoundException('Message not found');
    return message;
  }

  // Delete message (soft delete)
  async remove(messageId: string): Promise<Message> {
    const message = await this.messageModel.findByIdAndUpdate(
      messageId,
      { deleted: true },
      { new: true },
    );
    if (!message) throw new NotFoundException('Message not found');
    return message;
  }
}
