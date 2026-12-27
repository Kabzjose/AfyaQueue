export type Role = 'PATIENT' | 'STAFF' | 'ADMIN';

export type AppointmentStatus =
  | 'BOOKED'
  | 'CHECKED_IN'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'NO_SHOW';

export type QueueStatus = 'WAITING' | 'CALLED' | 'IN_SERVICE' | 'DONE' | 'SKIPPED';

export type Priority = 'NORMAL' | 'PRIORITY' | 'EMERGENCY';

export interface AuthMe {
  sub: string;
  role: Role;
}

export interface StaffMe {
  id: string;
  facilityId: string;
  fullName: string;
}

export interface Facility {
  id: string;
  name: string;
  county: string;
  address: string | null;
}

export interface FacilityStaffMember {
  id: string;
  facilityId: string;
  fullName: string;
  title: string | null;
}

export interface AdminStaffMember {
  id: string;
  facilityId: string;
  fullName: string;
  title: string | null;
  isActive: boolean;
  facility: { name: string; county: string };
  user: { phone: string };
}

export interface PatientAppointment {
  id: string;
  patientId: string;
  facilityId: string;
  staffId: string;
  startsAt: string;
  status: AppointmentStatus;
  createdAt: string;
  facility: { name: string };
  staff: { fullName: string };
}

export interface StaffDayAppointment {
  id: string;
  patientId: string;
  facilityId: string;
  staffId: string;
  startsAt: string;
  status: AppointmentStatus;
  patient: { fullName: string; phone: string };
  staff: { fullName: string };
}

export interface PatientQueuePosition {
  facilityId: string;
  ticketNumber: number;
  status: QueueStatus;
  peopleAhead: number;
}

export interface QueueEntry {
  id: string;
  facilityId: string;
  patientId: string;
  appointmentId: string | null;
  queueDate: string;
  ticketNumber: number;
  priority: Priority;
  status: QueueStatus;
  checkedInAt: string;
  calledAt: string | null;
  completedAt: string | null;
  patient: {
    fullName: string;
    phone: string;
  };
}

export interface Schedule {
  id: string;
  staffId: string;
  weekday: number; // 0 = Sunday
  startMinute: number;
  endMinute: number;
  slotMinutes: number;
}
