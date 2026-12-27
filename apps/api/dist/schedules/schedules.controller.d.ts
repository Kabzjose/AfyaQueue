import type { AuthUser } from '../auth/auth.decorators.js';
import { CreateScheduleDto } from './create-schedule.dto.js';
import { SchedulesService } from './schedules.service.js';
export declare class SchedulesController {
    private readonly schedules;
    constructor(schedules: SchedulesService);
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
}
