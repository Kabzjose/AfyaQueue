var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { toNairobiDate, dayRange } from '../appointments/slots.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { QueueGateway } from './queue.gateway.js';
const TRANSITIONS = {
    WAITING: ['CALLED', 'SKIPPED'],
    CALLED: ['IN_SERVICE', 'WAITING', 'SKIPPED'],
    IN_SERVICE: ['DONE'],
    SKIPPED: ['WAITING'],
    DONE: [],
};
const ORDER = [
    { priority: 'desc' },
    { checkedInAt: 'asc' },
    { ticketNumber: 'asc' },
];
const today = () => new Date(`${toNairobiDate(new Date())}T00:00:00Z`);
let QueueService = class QueueService {
    prisma;
    gateway;
    constructor(prisma, gateway) {
        this.prisma = prisma;
        this.gateway = gateway;
    }
    async list(userId) {
        const { facilityId } = await this.staffFor(userId);
        return this.prisma.queueEntry.findMany({
            where: { facilityId, queueDate: today() },
            include: { patient: { select: { fullName: true, phone: true } } },
            orderBy: ORDER,
        });
    }
    async checkIn(userId, { appointmentId, priority }) {
        const { facilityId } = await this.staffFor(userId);
        const { start, end } = dayRange(toNairobiDate(new Date()));
        const entry = await this.prisma.$transaction(async (tx) => {
            const appointment = await tx.appointment.findFirst({
                where: { id: appointmentId, facilityId, startsAt: { gte: start, lt: end } },
            });
            if (!appointment)
                throw new NotFoundException('No such appointment today');
            const { count } = await tx.appointment.updateMany({
                where: { id: appointmentId, status: 'BOOKED' },
                data: { status: 'CHECKED_IN' },
            });
            if (!count)
                throw new ConflictException('Appointment cannot be checked in');
            return this.addEntry(tx, facilityId, appointment.patientId, priority, appointmentId);
        });
        this.gateway.queueChanged(facilityId);
        return entry;
    }
    async walkIn(userId, { fullName, phone, priority }) {
        const { facilityId } = await this.staffFor(userId);
        const entry = await this.prisma.$transaction(async (tx) => {
            const patient = (await tx.patientProfile.findFirst({ where: { userId: null, phone, fullName } })) ??
                (await tx.patientProfile.create({ data: { fullName, phone } }));
            return this.addEntry(tx, facilityId, patient.id, priority);
        });
        this.gateway.queueChanged(facilityId);
        return entry;
    }
    async callNext(userId) {
        const { facilityId } = await this.staffFor(userId);
        const entry = await this.prisma.$transaction(async (tx) => {
            await this.lock(tx, facilityId);
            const next = await tx.queueEntry.findFirst({
                where: { facilityId, queueDate: today(), status: 'WAITING' },
                orderBy: ORDER,
            });
            if (!next)
                throw new NotFoundException('Nobody is waiting');
            return tx.queueEntry.update({
                where: { id: next.id },
                data: { status: 'CALLED', calledAt: new Date() },
            });
        });
        this.gateway.queueChanged(facilityId);
        return entry;
    }
    async setStatus(userId, id, status) {
        const { facilityId } = await this.staffFor(userId);
        const entry = await this.findEntry(id, facilityId);
        if (!TRANSITIONS[entry.status].includes(status)) {
            throw new ConflictException(`Cannot go from ${entry.status} to ${status}`);
        }
        await this.prisma.$transaction(async (tx) => {
            const { count } = await tx.queueEntry.updateMany({
                where: { id, status: entry.status },
                data: {
                    status,
                    ...(status === 'CALLED' && { calledAt: new Date() }),
                    ...(status === 'DONE' && { completedAt: new Date() }),
                },
            });
            if (!count)
                throw new ConflictException('Someone else updated this entry');
            if (status === 'DONE' && entry.appointmentId) {
                await tx.appointment.update({
                    where: { id: entry.appointmentId },
                    data: { status: 'COMPLETED' },
                });
            }
        });
        this.gateway.queueChanged(facilityId);
        return { id, status };
    }
    async setPriority(userId, id, priority) {
        const { facilityId } = await this.staffFor(userId);
        await this.findEntry(id, facilityId);
        const entry = await this.prisma.queueEntry.update({ where: { id }, data: { priority } });
        this.gateway.queueChanged(facilityId);
        return entry;
    }
    async mine(userId) {
        const entries = await this.prisma.queueEntry.findMany({
            where: {
                patient: { userId },
                queueDate: today(),
                status: { in: ['WAITING', 'CALLED', 'IN_SERVICE'] },
            },
        });
        return Promise.all(entries.map(async ({ id, facilityId, ticketNumber, status }) => {
            const waiting = await this.prisma.queueEntry.findMany({
                where: { facilityId, queueDate: today(), status: 'WAITING' },
                orderBy: ORDER,
                select: { id: true },
            });
            const index = waiting.findIndex((w) => w.id === id);
            return { facilityId, ticketNumber, status, peopleAhead: index < 0 ? 0 : index };
        }));
    }
    async addEntry(tx, facilityId, patientId, priority, appointmentId) {
        await this.lock(tx, facilityId);
        const queueDate = today();
        const { _max } = await tx.queueEntry.aggregate({
            where: { facilityId, queueDate },
            _max: { ticketNumber: true },
        });
        return tx.queueEntry.create({
            data: {
                facilityId,
                patientId,
                appointmentId,
                priority,
                queueDate,
                ticketNumber: (_max.ticketNumber ?? 0) + 1,
            },
        });
    }
    lock(tx, facilityId) {
        return tx.$executeRaw `SELECT pg_advisory_xact_lock(hashtext(${facilityId}))`;
    }
    async findEntry(id, facilityId) {
        const entry = await this.prisma.queueEntry.findFirst({ where: { id, facilityId } });
        if (!entry)
            throw new NotFoundException('Queue entry not found');
        return entry;
    }
    async staffFor(userId) {
        const staff = await this.prisma.staff.findUnique({ where: { userId } });
        if (!staff?.isActive)
            throw new ForbiddenException();
        return staff;
    }
};
QueueService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        QueueGateway])
], QueueService);
export { QueueService };
//# sourceMappingURL=queue.service.js.map