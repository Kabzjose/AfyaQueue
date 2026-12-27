import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client/runtime/client").DbNullClass;
export declare const JsonNull: import("@prisma/client/runtime/client").JsonNullClass;
export declare const AnyNull: import("@prisma/client/runtime/client").AnyNullClass;
export declare const ModelName: {
    readonly User: "User";
    readonly PatientProfile: "PatientProfile";
    readonly Facility: "Facility";
    readonly Staff: "Staff";
    readonly Schedule: "Schedule";
    readonly Appointment: "Appointment";
    readonly QueueEntry: "QueueEntry";
    readonly Notification: "Notification";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly phone: "phone";
    readonly email: "email";
    readonly passwordHash: "passwordHash";
    readonly role: "role";
    readonly createdAt: "createdAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const PatientProfileScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly fullName: "fullName";
    readonly phone: "phone";
    readonly dateOfBirth: "dateOfBirth";
};
export type PatientProfileScalarFieldEnum = (typeof PatientProfileScalarFieldEnum)[keyof typeof PatientProfileScalarFieldEnum];
export declare const FacilityScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly county: "county";
    readonly address: "address";
};
export type FacilityScalarFieldEnum = (typeof FacilityScalarFieldEnum)[keyof typeof FacilityScalarFieldEnum];
export declare const StaffScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly facilityId: "facilityId";
    readonly fullName: "fullName";
    readonly title: "title";
    readonly isActive: "isActive";
};
export type StaffScalarFieldEnum = (typeof StaffScalarFieldEnum)[keyof typeof StaffScalarFieldEnum];
export declare const ScheduleScalarFieldEnum: {
    readonly id: "id";
    readonly staffId: "staffId";
    readonly weekday: "weekday";
    readonly startMinute: "startMinute";
    readonly endMinute: "endMinute";
    readonly slotMinutes: "slotMinutes";
};
export type ScheduleScalarFieldEnum = (typeof ScheduleScalarFieldEnum)[keyof typeof ScheduleScalarFieldEnum];
export declare const AppointmentScalarFieldEnum: {
    readonly id: "id";
    readonly patientId: "patientId";
    readonly facilityId: "facilityId";
    readonly staffId: "staffId";
    readonly startsAt: "startsAt";
    readonly status: "status";
    readonly createdAt: "createdAt";
};
export type AppointmentScalarFieldEnum = (typeof AppointmentScalarFieldEnum)[keyof typeof AppointmentScalarFieldEnum];
export declare const QueueEntryScalarFieldEnum: {
    readonly id: "id";
    readonly facilityId: "facilityId";
    readonly patientId: "patientId";
    readonly appointmentId: "appointmentId";
    readonly queueDate: "queueDate";
    readonly ticketNumber: "ticketNumber";
    readonly priority: "priority";
    readonly status: "status";
    readonly checkedInAt: "checkedInAt";
    readonly calledAt: "calledAt";
    readonly completedAt: "completedAt";
};
export type QueueEntryScalarFieldEnum = (typeof QueueEntryScalarFieldEnum)[keyof typeof QueueEntryScalarFieldEnum];
export declare const NotificationScalarFieldEnum: {
    readonly id: "id";
    readonly appointmentId: "appointmentId";
    readonly message: "message";
    readonly sendAt: "sendAt";
    readonly status: "status";
};
export type NotificationScalarFieldEnum = (typeof NotificationScalarFieldEnum)[keyof typeof NotificationScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
