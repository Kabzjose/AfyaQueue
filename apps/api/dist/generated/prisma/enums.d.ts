export declare const Role: {
    readonly PATIENT: "PATIENT";
    readonly STAFF: "STAFF";
    readonly ADMIN: "ADMIN";
};
export type Role = (typeof Role)[keyof typeof Role];
export declare const AppointmentStatus: {
    readonly BOOKED: "BOOKED";
    readonly CHECKED_IN: "CHECKED_IN";
    readonly COMPLETED: "COMPLETED";
    readonly CANCELLED: "CANCELLED";
    readonly NO_SHOW: "NO_SHOW";
};
export type AppointmentStatus = (typeof AppointmentStatus)[keyof typeof AppointmentStatus];
export declare const QueueStatus: {
    readonly WAITING: "WAITING";
    readonly CALLED: "CALLED";
    readonly IN_SERVICE: "IN_SERVICE";
    readonly DONE: "DONE";
    readonly SKIPPED: "SKIPPED";
};
export type QueueStatus = (typeof QueueStatus)[keyof typeof QueueStatus];
export declare const Priority: {
    readonly NORMAL: "NORMAL";
    readonly PRIORITY: "PRIORITY";
    readonly EMERGENCY: "EMERGENCY";
};
export type Priority = (typeof Priority)[keyof typeof Priority];
export declare const NotificationStatus: {
    readonly PENDING: "PENDING";
    readonly SENT: "SENT";
    readonly FAILED: "FAILED";
};
export type NotificationStatus = (typeof NotificationStatus)[keyof typeof NotificationStatus];
