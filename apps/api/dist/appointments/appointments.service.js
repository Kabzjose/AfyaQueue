var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { buildSlots, dayRange, toNairobiDate, weekdayOf } from './slots.js';
let AppointmentsService = class AppointmentsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async freeSlots(staffId, date) {
        const staff = await this.prisma.staff.findFirst({
            where: { id: staffId, isActive: true },
            include: { schedules: { where: { weekday: weekdayOf(date) } } },
        });
        if (!staff)
            throw new NotFoundException('Staff not found');
        const { start, end } = dayRange(date);
        const booked = await this.prisma.appointment.findMany({
            where: { staffId, startsAt: { gte: start, lt: end }, status: { not: 'CANCELLED' } },
            select: { startsAt: true },
        });
        const taken = new Set(booked.map((a) => a.startsAt.getTime()));
        return buildSlots(date, staff.schedules).filter((slot) => slot.getTime() > Date.now() && !taken.has(slot.getTime()));
    }
    async book(userId, dto) {
        const patient = await this.patientFor(userId);
        const startsAt = new Date(dto.startsAt);
        const slots = await this.freeSlots(dto.staffId, toNairobiDate(startsAt));
        if (!slots.some((s) => s.getTime() === startsAt.getTime())) {
            throw new BadRequestException('That slot is not available');
        }
        const staff = await this.prisma.staff.findUniqueOrThrow({ where: { id: dto.staffId } });
        try {
            return await this.prisma.appointment.create({
                data: { patientId: patient.id, staffId: staff.id, facilityId: staff.facilityId, startsAt },
            });
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new ConflictException('That slot was just taken');
            }
            throw error;
        }
    }
    async history(userId) {
        const patient = await this.patientFor(userId);
        return this.prisma.appointment.findMany({
            where: { patientId: patient.id },
            include: {
                facility: { select: { name: true } },
                staff: { select: { fullName: true } },
            },
            orderBy: { startsAt: 'desc' },
        });
    }
    async forFacilityDay(userId, date) {
        const staff = await this.prisma.staff.findUnique({ where: { userId } });
        if (!staff?.isActive)
            throw new ForbiddenException();
        const { start, end } = dayRange(date);
        return this.prisma.appointment.findMany({
            where: { facilityId: staff.facilityId, startsAt: { gte: start, lt: end } },
            include: {
                patient: { select: { fullName: true, phone: true } },
                staff: { select: { fullName: true } },
            },
            orderBy: { startsAt: 'asc' },
        });
    }
    async cancel(id, user) {
        const appointment = await this.prisma.appointment.findUnique({
            where: { id },
            include: { patient: true },
        });
        if (!appointment)
            throw new NotFoundException('Appointment not found');
        if (user.role === 'PATIENT' && appointment.patient.userId !== user.sub) {
            throw new ForbiddenException();
        }
        if (user.role === 'STAFF') {
            const staff = await this.prisma.staff.findUnique({ where: { userId: user.sub } });
            if (!staff?.isActive || staff.facilityId !== appointment.facilityId) {
                throw new ForbiddenException();
            }
        }
        const { count } = await this.prisma.appointment.updateMany({
            where: { id, status: 'BOOKED' },
            data: { status: 'CANCELLED' },
        });
        if (!count)
            throw new ConflictException('Only booked appointments can be cancelled');
        return { id, status: 'CANCELLED' };
    }
    async patientFor(userId) {
        const patient = await this.prisma.patientProfile.findUnique({ where: { userId } });
        if (!patient)
            throw new ForbiddenException('No patient profile');
        return patient;
    }
};
AppointmentsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], AppointmentsService);
export { AppointmentsService };
//# sourceMappingURL=appointments.service.js.map