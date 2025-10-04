import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
export type CallDocument = HydratedDocument<Call>;
@Schema({ timestamps: true })
export class Call {
  @Prop({ required: true })
  callerId: string;

  @Prop({ type: [String], required: true })
  participantIds: string[];

  @Prop({ default: false })
  isGroup: boolean;

  @Prop({ enum: ['audio', 'video'], required: true })
  type: string;

  @Prop()
  chatRoomId?: string;

  @Prop({
    enum: ['initiated', 'connected', 'missed', 'declined', 'ended'],
    default: 'initiated',
  })
  status: string;

  @Prop()
  startTime: Date;

  @Prop()
  endTime: Date;
}

export const CallSchema = SchemaFactory.createForClass(Call);
