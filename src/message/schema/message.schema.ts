import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument, Types } from 'mongoose';
export type MessageDocument = HydratedDocument<Message>;
@Schema({ timestamps: true })
export class Message extends Document {
  @Prop({ type: Types.ObjectId, ref: 'ChatRoom', required: true })
  chatRoomId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  senderId: Types.ObjectId;

  @Prop({ required: true })
  content: string;

  @Prop({ enum: ['text', 'image', 'video', 'file'], default: 'text' })
  type: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }], default: [] })
  readBy: Types.ObjectId[]; // userIds who have seen the message

  @Prop({ default: false })
  deleted?: boolean; // soft delete

  @Prop({ default: false })
  revoked?: boolean; // if sender deletes message for everyone

  @Prop()
  sentAt: Date;
}

export const MessageSchema = SchemaFactory.createForClass(Message);
