import { Priority, QueueStatus } from '../generated/prisma/client.js';
export declare class CheckInDto {
    appointmentId: string;
    priority?: Priority;
}
export declare class WalkInDto {
    fullName: string;
    phone: string;
    priority?: Priority;
}
export declare class UpdateStatusDto {
    status: QueueStatus;
}
export declare class UpdatePriorityDto {
    priority: Priority;
}
