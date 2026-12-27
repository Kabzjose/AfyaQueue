import { Priority, QueueStatus } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CheckInDto, WalkInDto } from './queue.dto.js';
import { QueueGateway } from './queue.gateway.js';
export declare class QueueService {
    private readonly prisma;
    private readonly gateway;
    constructor(prisma: PrismaService, gateway: QueueGateway);
    list(userId: string): Promise<({
        patient: {
            phone: string;
            fullName: string;
        };
    } & {
        id: string;
        facilityId: string;
        patientId: string;
        status: QueueStatus;
        appointmentId: string | null;
        priority: Priority;
        ticketNumber: number;
        checkedInAt: Date;
        queueDate: Date;
        calledAt: Date | null;
        completedAt: Date | null;
    })[]>;
    checkIn(userId: string, { appointmentId, priority }: CheckInDto): Promise<{
        id: string;
        facilityId: string;
        patientId: string;
        status: QueueStatus;
        appointmentId: string | null;
        priority: Priority;
        ticketNumber: number;
        checkedInAt: Date;
        queueDate: Date;
        calledAt: Date | null;
        completedAt: Date | null;
    }>;
    walkIn(userId: string, { fullName, phone, priority }: WalkInDto): Promise<{
        id: string;
        facilityId: string;
        patientId: string;
        status: QueueStatus;
        appointmentId: string | null;
        priority: Priority;
        ticketNumber: number;
        checkedInAt: Date;
        queueDate: Date;
        calledAt: Date | null;
        completedAt: Date | null;
    }>;
    callNext(userId: string): Promise<{
        id: string;
        facilityId: string;
        patientId: string;
        status: QueueStatus;
        appointmentId: string | null;
        priority: Priority;
        ticketNumber: number;
        checkedInAt: Date;
        queueDate: Date;
        calledAt: Date | null;
        completedAt: Date | null;
    }>;
    setStatus(userId: string, id: string, status: QueueStatus): Promise<{
        id: string;
        status: QueueStatus;
    }>;
    setPriority(userId: string, id: string, priority: Priority): Promise<{
        id: string;
        facilityId: string;
        patientId: string;
        status: QueueStatus;
        appointmentId: string | null;
        priority: Priority;
        ticketNumber: number;
        checkedInAt: Date;
        queueDate: Date;
        calledAt: Date | null;
        completedAt: Date | null;
    }>;
    mine(userId: string): Promise<{
        facilityId: string;
        ticketNumber: number;
        status: QueueStatus;
        peopleAhead: number;
    }[]>;
    private addEntry;
    private lock;
    private findEntry;
    private staffFor;
}
