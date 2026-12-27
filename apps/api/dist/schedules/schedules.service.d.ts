import type { AuthUser } from '../auth/auth.decorators.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateScheduleDto } from './create-schedule.dto.js';
export declare class SchedulesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findForStaff(staffId: string): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        weekday: number;
        startMinute: number;
        endMinute: number;
        slotMinutes: number;
        id: string;
        staffId: string;
    }[]>;
    create(staffId: string, dto: CreateScheduleDto, user: AuthUser): Promise<{
        weekday: number;
        startMinute: number;
        endMinute: number;
        slotMinutes: number;
        id: string;
        staffId: string;
    }>;
    remove(id: string, user: AuthUser): Promise<{
        weekday: number;
        startMinute: number;
        endMinute: number;
        slotMinutes: number;
        id: string;
        staffId: string;
    }>;
    private assertCanManage;
}
