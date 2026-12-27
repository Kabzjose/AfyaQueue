import { JwtService } from '@nestjs/jwt';
import { OnGatewayConnection } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
export declare class QueueGateway implements OnGatewayConnection {
    private readonly jwt;
    server: Server;
    constructor(jwt: JwtService);
    handleConnection(socket: Socket): Promise<void>;
    queueChanged(facilityId: string): void;
}
