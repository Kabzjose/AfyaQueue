import {
  AlertTriangle,
  BellRing,
  CheckCircle2,
  Clock,
  FastForward,
  Minus,
  ShieldAlert,
  Stethoscope,
  XCircle,
} from 'lucide-react';
import type { AppointmentStatus, Priority, QueueStatus } from '@/lib/types';

export function PriorityBadge({ priority }: { priority: Priority }) {
  switch (priority) {
    case 'EMERGENCY':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-red-300 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-800">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Emergency
        </span>
      );
    case 'PRIORITY':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Priority
        </span>
      );
    case 'NORMAL':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
          <Minus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Normal
        </span>
      );
  }
}

export function QueueStatusBadge({ status }: { status: QueueStatus }) {
  switch (status) {
    case 'WAITING':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-800">
          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Waiting
        </span>
      );
    case 'CALLED':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-900">
          <BellRing className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Called
        </span>
      );
    case 'IN_SERVICE':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-900">
          <Stethoscope className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          In Service
        </span>
      );
    case 'DONE':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-900">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Done
        </span>
      );
    case 'SKIPPED':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-300 bg-orange-50 px-2.5 py-0.5 text-xs font-medium text-orange-900">
          <FastForward className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Skipped
        </span>
      );
  }
}

export function AppointmentStatusBadge({ status }: { status: AppointmentStatus }) {
  switch (status) {
    case 'BOOKED':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-900">
          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Booked
        </span>
      );
    case 'CHECKED_IN':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-900">
          <BellRing className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Checked In
        </span>
      );
    case 'COMPLETED':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-900">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Completed
        </span>
      );
    case 'CANCELLED':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
          <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Cancelled
        </span>
      );
    case 'NO_SHOW':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-300 bg-orange-50 px-2.5 py-0.5 text-xs font-medium text-orange-900">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          No Show
        </span>
      );
  }
}
