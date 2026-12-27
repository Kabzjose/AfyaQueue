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
var _a, _b;
import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { CurrentUser, Roles } from '../auth/auth.decorators.js';
import { CreateScheduleDto } from './create-schedule.dto.js';
import { SchedulesService } from './schedules.service.js';
let SchedulesController = class SchedulesController {
    schedules;
    constructor(schedules) {
        this.schedules = schedules;
    }
    findForStaff(staffId) {
        return this.schedules.findForStaff(staffId);
    }
    create(staffId, dto, user) {
        return this.schedules.create(staffId, dto, user);
    }
    remove(id, user) {
        return this.schedules.remove(id, user);
    }
};
__decorate([
    Get('staff/:staffId/schedules'),
    __param(0, Param('staffId', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "findForStaff", null);
__decorate([
    Roles('STAFF', 'ADMIN'),
    Post('staff/:staffId/schedules'),
    __param(0, Param('staffId', ParseUUIDPipe)),
    __param(1, Body()),
    __param(2, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_b = typeof CreateScheduleDto !== "undefined" && CreateScheduleDto) === "function" ? _b : Object, Object]),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "create", null);
__decorate([
    Roles('STAFF', 'ADMIN'),
    Delete('schedules/:id'),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "remove", null);
SchedulesController = __decorate([
    Controller(),
    __metadata("design:paramtypes", [typeof (_a = typeof SchedulesService !== "undefined" && SchedulesService) === "function" ? _a : Object])
], SchedulesController);
export { SchedulesController };
//# sourceMappingURL=schedules.controller.js.map