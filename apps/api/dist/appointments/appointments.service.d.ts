import type { AuthUser } from '../auth/auth.decorators.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { BookAppointmentDto } from './appointment.dto.js';
export declare class AppointmentsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    freeSlots(staffId: string, date: string): Promise<Date[]>;
    book(userId: string, dto: BookAppointmentDto): Promise<{
        id: string;
        facilityId: string;
        patientId: string;
        staffId: string;
        startsAt: Date;
        status: import("../generated/prisma/enums.js").AppointmentStatus;
        createdAt: Date;
    }>;
    history(userId: string): Promise<({
        staff: {
            fullName: string;
        };
        facility: {
            name: string;
        };
    } & {
        id: string;
        facilityId: string;
        patientId: string;
        staffId: string;
        startsAt: Date;
        status: import("../generated/prisma/enums.js").AppointmentStatus;
        createdAt: Date;
    })[]>;
    forFacilityDay(userId: string, date: string): Promise<({
        staff: {
            fullName: string;
        };
        patient: {
            fullName: string;
            phone: string;
        };
    } & {
        id: string;
        facilityId: string;
        patientId: string;
        staffId: string;
        startsAt: Date;
        status: import("../generated/prisma/enums.js").AppointmentStatus;
        createdAt: Date;
    })[]>;
    cancel(id: string, user: AuthUser): Promise<{
        id: string;
        status: string;
    }>;
    private patientFor;
}
