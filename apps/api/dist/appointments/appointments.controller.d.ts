import type { AuthUser } from '../auth/auth.decorators.js';
import { BookAppointmentDto, DateQueryDto, SlotsQueryDto } from './appointment.dto.js';
import { AppointmentsService } from './appointments.service.js';
export declare class AppointmentsController {
    private readonly appointments;
    constructor(appointments: AppointmentsService);
    slots(query: SlotsQueryDto): Promise<Date[]>;
    book(user: AuthUser, dto: BookAppointmentDto): Promise<{
        id: string;
        createdAt: Date;
        facilityId: string;
        staffId: string;
        patientId: string;
        startsAt: Date;
        status: import("../generated/prisma/enums.js").AppointmentStatus;
    }>;
    history(user: AuthUser): Promise<({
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
    forDay(user: AuthUser, query: DateQueryDto): Promise<({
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
}
