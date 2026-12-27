var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { CurrentUser, Roles } from '../auth/auth.decorators.js';
import { CheckInDto, UpdatePriorityDto, UpdateStatusDto, WalkInDto } from './queue.dto.js';
import { QueueService } from './queue.service.js';
let QueueController = class QueueController {
    queue;
    constructor(queue) {
        this.queue = queue;
    }
    list(user) {
        return this.queue.list(user.sub);
    }
    mine(user) {
        return this.queue.mine(user.sub);
    }
    checkIn(user, dto) {
        return this.queue.checkIn(user.sub, dto);
    }
    walkIn(user, dto) {
        return this.queue.walkIn(user.sub, dto);
    }
    callNext(user) {
        return this.queue.callNext(user.sub);
    }
    setStatus(user, id, dto) {
        return this.queue.setStatus(user.sub, id, dto.status);
    }
    setPriority(user, id, dto) {
        return this.queue.setPriority(user.sub, id, dto.priority);
    }
};
__decorate([
    Get(),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], QueueController.prototype, "list", null);
__decorate([
    Roles('PATIENT'),
    Get('mine'),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], QueueController.prototype, "mine", null);
__decorate([
    Post('check-in'),
    __param(0, CurrentUser()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CheckInDto]),
    __metadata("design:returntype", void 0)
], QueueController.prototype, "checkIn", null);
__decorate([
    Post('walk-in'),
    __param(0, CurrentUser()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, WalkInDto]),
    __metadata("design:returntype", void 0)
], QueueController.prototype, "walkIn", null);
__decorate([
    Post('call-next'),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], QueueController.prototype, "callNext", null);
__decorate([
    Patch(':id/status'),
    __param(0, CurrentUser()),
    __param(1, Param('id', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdateStatusDto]),
    __metadata("design:returntype", void 0)
], QueueController.prototype, "setStatus", null);
__decorate([
    Patch(':id/priority'),
    __param(0, CurrentUser()),
    __param(1, Param('id', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdatePriorityDto]),
    __metadata("design:returntype", void 0)
], QueueController.prototype, "setPriority", null);
QueueController = __decorate([
    Roles('STAFF'),
    Controller('queue'),
    __metadata("design:paramtypes", [QueueService])
], QueueController);
export { QueueController };
//# sourceMappingURL=queue.controller.js.map