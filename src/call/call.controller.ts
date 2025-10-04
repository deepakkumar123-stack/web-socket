import { Controller, Post, Get, Patch, Param, Body } from '@nestjs/common';
import { CallService } from './call.service';
import { CreateCallDto } from './dto/create-call.dto';
import { UpdateCallDto } from './dto/update-call.dto';

@Controller('calls')
export class CallController {
  constructor(private readonly callService: CallService) {}

  // Create a new call
  @Post()
  async create(@Body() dto: CreateCallDto) {
    return this.callService.create(dto);
  }

  // Get call by ID
  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.callService.findById(id);
  }

  // Update call status
  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateCallDto) {
    return this.callService.update(id, dto);
  }

  // End call
  @Patch(':id/end')
  async endCall(@Param('id') id: string, @Body('userId') userId: string) {
    return this.callService.endCall(id, userId);
  }

  // Decline call
  @Patch(':id/decline')
  async declineCall(@Param('id') id: string, @Body('userId') userId: string) {
    return this.callService.declineCall(id, userId);
  }
}
