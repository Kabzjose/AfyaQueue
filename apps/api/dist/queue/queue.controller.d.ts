import type { AuthUser } from '../auth/auth.decorators.js';
import { CheckInDto, UpdatePriorityDto, UpdateStatusDto, WalkInDto } from './queue.dto.js';
import { QueueService } from './queue.service.js';
export declare class QueueController {
    private readonly queue;
    constructor(queue: QueueService);
    list(user: AuthUser): Promise<({
        patient: {
            phone: string;
            fullName: string;
        };
    } & {
        id: string;
        facilityId: string;
        patientId: string;
        status: import("../generated/prisma/enums.js").QueueStatus;
        appointmentId: string | null;
        queueDate: Date;
        ticketNumber: number;
        priority: import("../generated/prisma/enums.js").Priority;
        checkedInAt: Date;
        calledAt: Date | null;
        completedAt: Date | null;
    })[]>;
    mine(user: AuthUser): Promise<{
        facilityId: string;
        ticketNumber: number;
        status: import("../generated/prisma/enums.js").QueueStatus;
        peopleAhead: number;
    }[]>;
    checkIn(user: AuthUser, dto: CheckInDto): Promise<{
        id: string;
        facilityId: string;
        patientId: string;
        status: import("../generated/prisma/enums.js").QueueStatus;
        appointmentId: string | null;
        queueDate: Date;
        ticketNumber: number;
        priority: import("../generated/prisma/enums.js").Priority;
        checkedInAt: Date;
        calledAt: Date | null;
        completedAt: Date | null;
    }>;
    walkIn(user: AuthUser, dto: WalkInDto): Promise<{
        id: string;
        facilityId: string;
        patientId: string;
        status: import("../generated/prisma/enums.js").QueueStatus;
        appointmentId: string | null;
        queueDate: Date;
        ticketNumber: number;
        priority: import("../generated/prisma/enums.js").Priority;
        checkedInAt: Date;
        calledAt: Date | null;
        completedAt: Date | null;
    }>;
    callNext(user: AuthUser): Promise<{
        id: string;
        facilityId: string;
        patientId: string;
        status: import("../generated/prisma/enums.js").QueueStatus;
        appointmentId: string | null;
        queueDate: Date;
        ticketNumber: number;
        priority: import("../generated/prisma/enums.js").Priority;
        checkedInAt: Date;
        calledAt: Date | null;
        completedAt: Date | null;
    }>;
    setStatus(user: AuthUser, id: string, dto: UpdateStatusDto): Promise<{
        id: string;
        status: import("../generated/prisma/enums.js").QueueStatus;
    }>;
    setPriority(user: AuthUser, id: string, dto: UpdatePriorityDto): Promise<{
        id: string;
        facilityId: string;
        patientId: string;
        status: import("../generated/prisma/enums.js").QueueStatus;
        appointmentId: string | null;
        queueDate: Date;
        ticketNumber: number;
        priority: import("../generated/prisma/enums.js").Priority;
        checkedInAt: Date;
        calledAt: Date | null;
        completedAt: Date | null;
    }>;
}
