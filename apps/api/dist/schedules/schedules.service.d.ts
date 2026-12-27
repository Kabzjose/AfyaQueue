import type { AuthUser } from '../auth/auth.decorators.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateScheduleDto } from './create-schedule.dto.js';
export declare class SchedulesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findForStaff(staffId: string): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: string;
        staffId: string;
        weekday: number;
        startMinute: number;
        endMinute: number;
        slotMinutes: number;
    }[]>;
    create(staffId: string, dto: CreateScheduleDto, user: AuthUser): Promise<{
        id: string;
        staffId: string;
        weekday: number;
        startMinute: number;
        endMinute: number;
        slotMinutes: number;
    }>;
    remove(id: string, user: AuthUser): Promise<{
        id: string;
        staffId: string;
        weekday: number;
        startMinute: number;
        endMinute: number;
        slotMinutes: number;
    }>;
    private assertCanManage;
}
