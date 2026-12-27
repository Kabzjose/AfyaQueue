import type { AuthUser } from '../auth/auth.decorators.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { BookAppointmentDto } from './appointment.dto.js';
export declare class AppointmentsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    freeSlots(staffId: string, date: string): Promise<Date[]>;
    book(userId: string, dto: BookAppointmentDto): Promise<{
        id: string;
        createdAt: Date;
        facilityId: string;
        staffId: string;
        patientId: string;
        startsAt: Date;
        status: import("../generated/prisma/enums.js").AppointmentStatus;
    }>;
    history(userId: string): Promise<({
        facility: {
            name: string;
        };
        staff: {
            fullName: string;
        };
    } & {
        id: string;
        createdAt: Date;
        facilityId: string;
        staffId: string;
        patientId: string;
        startsAt: Date;
        status: import("../generated/prisma/enums.js").AppointmentStatus;
    })[]>;
    forFacilityDay(userId: string, date: string): Promise<({
        staff: {
            fullName: string;
        };
        patient: {
            phone: string;
            fullName: string;
        };
    } & {
        id: string;
        createdAt: Date;
        facilityId: string;
        staffId: string;
        patientId: string;
        startsAt: Date;
        status: import("../generated/prisma/enums.js").AppointmentStatus;
    })[]>;
    cancel(id: string, user: AuthUser): Promise<{
        id: string;
        status: string;
    }>;
    private patientFor;
}
