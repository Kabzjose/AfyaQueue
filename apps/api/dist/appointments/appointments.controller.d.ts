import type { AuthUser } from '../auth/auth.decorators.js';
import { BookAppointmentDto, DateQueryDto, SlotsQueryDto } from './appointment.dto.js';
import { AppointmentsService } from './appointments.service.js';
export declare class AppointmentsController {
    private readonly appointments;
    constructor(appointments: AppointmentsService);
    slots(query: SlotsQueryDto): Promise<Date[]>;
    book(user: AuthUser, dto: BookAppointmentDto): Promise<{
        id: string;
        facilityId: string;
        patientId: string;
        staffId: string;
        startsAt: Date;
        status: import("../generated/prisma/enums.js").AppointmentStatus;
        createdAt: Date;
    }>;
    history(user: AuthUser): Promise<({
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
    forDay(user: AuthUser, query: DateQueryDto): Promise<({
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
}
