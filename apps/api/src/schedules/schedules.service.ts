import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import type { AuthUser } from '../auth/auth.decorators.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateScheduleDto } from './create-schedule.dto.js';

@Injectable()
export class SchedulesService {
  constructor(private readonly prisma: PrismaService) {}

  findForStaff(staffId: string) {
    return this.prisma.schedule.findMany({
      where: { staffId },
      orderBy: [{ weekday: 'asc' }, { startMinute: 'asc' }],
    });
  }

  async create(staffId: string, dto: CreateScheduleDto, user: AuthUser) {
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
    if (overlap) throw new ConflictException('Overlaps an existing schedule');
    return this.prisma.schedule.create({ data: { ...dto, staffId } });
  }

  async remove(id: string, user: AuthUser) {
    const schedule = await this.prisma.schedule.findUnique({ where: { id } });
    if (!schedule) throw new NotFoundException('Schedule not found');
    await this.assertCanManage(schedule.staffId, user);
    return this.prisma.schedule.delete({ where: { id } });
  }

  // Admins manage anyone; staff only manage their own hours
  private async assertCanManage(staffId: string, user: AuthUser) {
    const staff = await this.prisma.staff.findUnique({ where: { id: staffId } });
    if (!staff) throw new NotFoundException('Staff not found');
    if (user.role !== 'ADMIN' && staff.userId !== user.sub) {
      throw new ForbiddenException();
    }
  }
}