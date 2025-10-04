import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument, Types } from 'mongoose';
export type ChatRoomDocument = HydratedDocument<ChatRoom>;
@Schema({ timestamps: true })
export class ChatRoom {
  // Creator of the chat room
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  creatorId: Types.ObjectId;

  // Participants in the chat room
  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }], required: true })
  participantIds: Types.ObjectId[];

  @Prop({ default: false })
  isGroup: boolean;

  @Prop()
  name?: string; // optional, for group chat

  @Prop()
  avatar?: string; // optional, group avatar

  @Prop({ type: Types.ObjectId, ref: 'Message' })
  lastMessageId?: Types.ObjectId;
}

// Create Mongoose schema
export const ChatRoomSchema = SchemaFactory.createForClass(ChatRoom);
