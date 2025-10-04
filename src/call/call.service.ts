import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Call, CallDocument } from './schema/call.schema';
import { CreateCallDto, CallStatus } from './dto/create-call.dto';
import { UpdateCallDto } from './dto/update-call.dto';

@Injectable()
export class CallService {
  constructor(
    @InjectModel(Call.name) private readonly callModel: Model<CallDocument>,
  ) {}

  async create(dto: CreateCallDto): Promise<Call> {
    const call = new this.callModel({
      ...dto,
      status: CallStatus.INITIATED,
    });
    return call.save();
  }

  async findById(id: string): Promise<CallDocument> {
    const call = await this.callModel.findById(id).exec();
    if (!call) throw new NotFoundException(`Call ${id} not found`);
    return call;
  }

  async update(id: string, dto: UpdateCallDto): Promise<Call> {
    const call = await this.callModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();
    if (!call) throw new NotFoundException(`Call ${id} not found`);
    return call;
  }

  async endCall(callId: string, userId: string): Promise<Call> {
    const call = await this.findById(callId);
    call.status = CallStatus.ENDED;
    call.endTime = new Date();
    return call.save();
  }

  async declineCall(callId: string, userId: string): Promise<Call> {
    const call = await this.findById(callId);
    call.status = CallStatus.DECLINED;
    return call.save();
  }
}
