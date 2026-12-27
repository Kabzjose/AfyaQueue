import type { AuthUser } from '../auth/auth.decorators.js';
import { CreateScheduleDto } from './create-schedule.dto.js';
import { SchedulesService } from './schedules.service.js';
export declare class SchedulesController {
    private readonly schedules;
    constructor(schedules: SchedulesService);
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
}
