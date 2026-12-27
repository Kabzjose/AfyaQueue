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
var _a, _b, _c, _d;
import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { CurrentUser, Roles } from '../auth/auth.decorators.js';
import { BookAppointmentDto, DateQueryDto, SlotsQueryDto } from './appointment.dto.js';
import { AppointmentsService } from './appointments.service.js';
let AppointmentsController = class AppointmentsController {
    appointments;
    constructor(appointments) {
        this.appointments = appointments;
    }
    slots(query) {
        return this.appointments.freeSlots(query.staffId, query.date);
    }
    book(user, dto) {
        return this.appointments.book(user.sub, dto);
    }
    history(user) {
        return this.appointments.history(user.sub);
    }
    forDay(user, query) {
        return this.appointments.forFacilityDay(user.sub, query.date);
    }
    cancel(id, user) {
        return this.appointments.cancel(id, user);
    }
};
__decorate([
    Get('slots'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof SlotsQueryDto !== "undefined" && SlotsQueryDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "slots", null);
__decorate([
    Roles('PATIENT'),
    Post(),
    __param(0, CurrentUser()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_c = typeof BookAppointmentDto !== "undefined" && BookAppointmentDto) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "book", null);
__decorate([
    Roles('PATIENT'),
    Get('mine'),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "history", null);
__decorate([
    Roles('STAFF'),
    Get(),
    __param(0, CurrentUser()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_d = typeof DateQueryDto !== "undefined" && DateQueryDto) === "function" ? _d : Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "forDay", null);
__decorate([
    Patch(':id/cancel'),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "cancel", null);
AppointmentsController = __decorate([
    Controller('appointments'),
    __metadata("design:paramtypes", [typeof (_a = typeof AppointmentsService !== "undefined" && AppointmentsService) === "function" ? _a : Object])
], AppointmentsController);
export { AppointmentsController };
//# sourceMappingURL=appointments.controller.js.map