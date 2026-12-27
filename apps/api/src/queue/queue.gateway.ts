import { JwtService } from '@nestjs/jwt';
import { OnGatewayConnection, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: { origin: 'http://localhost:3001' } })
export class QueueGateway implements OnGatewayConnection {
  @WebSocketServer()
  server: Server;

  constructor(private readonly jwt: JwtService) {}

  async handleConnection(socket: Socket) {
    const { token, facilityId } = socket.handshake.auth;
    try {
      await this.jwt.verifyAsync(token);
      if (typeof facilityId !== 'string') throw new Error('No facility');
      await socket.join(`facility:${facilityId}`);
    } catch {
      socket.disconnect();
    }
  }

  // Sends no patient data: clients refetch what they are allowed to see
  queueChanged(facilityId: string) {
    this.server.to(`facility:${facilityId}`).emit('queue:updated', { facilityId });
  }
}