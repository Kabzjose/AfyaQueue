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
import { PrismaService } from '../prisma/prisma.service.js';
let SchedulesService = class SchedulesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findForStaff(staffId) {
        return this.prisma.schedule.findMany({
            where: { staffId },
            orderBy: [{ weekday: 'asc' }, { startMinute: 'asc' }],
        });
    }
    async create(staffId, dto, user) {
        await this.assertCanManage(staffId, user);
        if (dto.endMinute <= dto.startMinute) {
            throw new BadRequestException('End time must be after start time');
        }
        const overlap = await this.prisma.schedule.findFirst({
            where: {
                staffId,
                weekday: dto.weekday,
                startMinute: { lt: dto.endMinute },
                endMinute: { gt: dto.startMinute },
            },
        });
        if (overlap)
            throw new ConflictException('Overlaps an existing schedule');
        return this.prisma.schedule.create({ data: { ...dto, staffId } });
    }
    async remove(id, user) {
        const schedule = await this.prisma.schedule.findUnique({ where: { id } });
        if (!schedule)
            throw new NotFoundException('Schedule not found');
        await this.assertCanManage(schedule.staffId, user);
        return this.prisma.schedule.delete({ where: { id } });
    }
    async assertCanManage(staffId, user) {
        const staff = await this.prisma.staff.findUnique({ where: { id: staffId } });
        if (!staff)
            throw new NotFoundException('Staff not found');
        if (user.role !== 'ADMIN' && staff.userId !== user.sub) {
            throw new ForbiddenException();
        }
    }
};
SchedulesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], SchedulesService);
export { SchedulesService };
//# sourceMappingURL=schedules.service.js.map