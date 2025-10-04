import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { CallService } from './call.service';
import { CreateCallDto } from './dto/create-call.dto';

@WebSocketGateway({ cors: true })
export class CallGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  constructor(private readonly callService: CallService) {}

  afterInit(server: Server) {
    console.log('CallGateway initialized', server);
  }

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  // ----------------- Initiate Call -----------------
  @SubscribeMessage('initiateCall')
  async handleInitiateCall(
    @MessageBody() createCallDto: CreateCallDto,
    @ConnectedSocket() client: Socket,
  ) {
    const call = await this.callService.create(createCallDto);

    // Notify all participants
    createCallDto.participantIds.forEach((userId) => {
      this.server.to(userId.toString()).emit('incomingCall', call);
    });

    return call;
  }

  // ----------------- Join Call Room -----------------
  @SubscribeMessage('joinCall')
  handleJoinCall(
    @MessageBody() data: { callId: string; userId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(data.callId);
    this.server.to(data.callId).emit('userJoined', data.userId);
    console.log(`User ${data.userId} joined call ${data.callId}`);
  }

  // ----------------- End Call -----------------
  @SubscribeMessage('endCall')
  async handleEndCall(@MessageBody() data: { callId: string; userId: string }) {
    const call = await this.callService.endCall(data.callId, data.userId);
    this.server.to(data.callId).emit('callEnded', call);
    console.log(`Call ${data.callId} ended by ${data.userId}`);
  }

  // ----------------- Decline Call -----------------
  @SubscribeMessage('declineCall')
  handleDeclineCall(@MessageBody() data: { callId: string; userId: string }) {
    this.server.to(data.callId).emit('callDeclined', data.userId);
    console.log(`User ${data.userId} declined call ${data.callId}`);
  }
}
