var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { JwtService } from '@nestjs/jwt';
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
let QueueGateway = class QueueGateway {
    jwt;
    server;
    constructor(jwt) {
        this.jwt = jwt;
    }
    async handleConnection(socket) {
        const { token, facilityId } = socket.handshake.auth;
        try {
            await this.jwt.verifyAsync(token);
            if (typeof facilityId !== 'string')
                throw new Error('No facility');
            await socket.join(`facility:${facilityId}`);
        }
        catch {
            socket.disconnect();
        }
    }
    queueChanged(facilityId) {
        this.server.to(`facility:${facilityId}`).emit('queue:updated', { facilityId });
    }
};
__decorate([
    WebSocketServer(),
    __metadata("design:type", Server)
], QueueGateway.prototype, "server", void 0);
QueueGateway = __decorate([
    WebSocketGateway({ cors: { origin: 'http://localhost:3001' } }),
    __metadata("design:paramtypes", [JwtService])
], QueueGateway);
export { QueueGateway };
//# sourceMappingURL=queue.gateway.js.map