import {
  Activity,
  Building2,
  CalendarCheck,
  CalendarPlus,
  Clock,
  ListOrdered,
  MapPin,
  Users,
} from 'lucide-react';
import type { NavItem } from '@/components/AppShell';

export const STAFF_NAV: NavItem[] = [
  { href: '/staff', label: 'Live Monitor', icon: Activity, section: 'MAIN MENU' },
  { href: '/staff/queue', label: 'Queue Management', icon: ListOrdered, section: 'MAIN MENU' },
  { href: '/staff/appointments', label: 'Appointments', icon: CalendarCheck, section: 'MAIN MENU' },
  { href: '/staff/hours', label: 'My Working Hours', icon: Clock, section: 'SYSTEM' },
];

export const PATIENT_NAV: NavItem[] = [
  { href: '/patient', label: 'Live Queue & Visits', icon: Activity, section: 'MAIN MENU' },
  { href: '/patient/book', label: 'Book Appointment', icon: CalendarPlus, section: 'MAIN MENU' },
  { href: '/facilities', label: 'Find Clinics', icon: MapPin, section: 'SYSTEM' },
];

export const ADMIN_NAV: NavItem[] = [
  { href: '/admin', label: 'Clinics & Facilities', icon: Building2, section: 'MAIN MENU' },
  { href: '/admin/staff', label: 'Workers & Hours', icon: Users, section: 'MAIN MENU' },
  { href: '/facilities', label: 'Public Directory', icon: MapPin, section: 'SYSTEM' },
];
