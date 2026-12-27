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
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EF4444]/30 bg-[#EF4444]/10 px-2.5 py-0.5 text-xs font-semibold text-[#B91C1C]">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Emergency
        </span>
      );
    case 'PRIORITY':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Priority
        </span>
      );
    case 'NORMAL':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EAF0] bg-[#F5F7FA] px-2.5 py-0.5 text-xs font-medium text-[#687386]">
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
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EAF0] bg-[#F5F7FA] px-2.5 py-0.5 text-xs font-medium text-[#172033]">
          <Clock className="h-3.5 w-3.5 shrink-0 text-[#687386]" aria-hidden="true" />
          Waiting
        </span>
      );
    case 'CALLED':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1677E8]/30 bg-[#EAF3FF] px-2.5 py-0.5 text-xs font-semibold text-[#125BB5]">
          <BellRing className="h-3.5 w-3.5 shrink-0 text-[#1677E8]" aria-hidden="true" />
          Called
        </span>
      );
    case 'IN_SERVICE':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14B8A6]/30 bg-[#14B8A6]/10 px-2.5 py-0.5 text-xs font-semibold text-[#0F766E]">
          <Stethoscope className="h-3.5 w-3.5 shrink-0 text-[#14B8A6]" aria-hidden="true" />
          In Consultation
        </span>
      );
    case 'DONE':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 text-xs font-semibold text-[#047857]">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
          Completed
        </span>
      );
    case 'SKIPPED':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-2.5 py-0.5 text-xs font-medium text-[#B45309]">
          <FastForward className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
          Skipped
        </span>
      );
  }
}

export function AppointmentStatusBadge({ status }: { status: AppointmentStatus }) {
  switch (status) {
    case 'BOOKED':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1677E8]/30 bg-[#EAF3FF] px-2.5 py-0.5 text-xs font-semibold text-[#125BB5]">
          <Clock className="h-3.5 w-3.5 shrink-0 text-[#1677E8]" aria-hidden="true" />
          Booked
        </span>
      );
    case 'CHECKED_IN':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14B8A6]/30 bg-[#14B8A6]/10 px-2.5 py-0.5 text-xs font-semibold text-[#0F766E]">
          <BellRing className="h-3.5 w-3.5 shrink-0 text-[#14B8A6]" aria-hidden="true" />
          Checked In
        </span>
      );
    case 'COMPLETED':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 text-xs font-semibold text-[#047857]">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
          Completed
        </span>
      );
    case 'CANCELLED':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EAF0] bg-[#F5F7FA] px-2.5 py-0.5 text-xs font-medium text-[#687386]">
          <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Cancelled
        </span>
      );
    case 'NO_SHOW':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-2.5 py-0.5 text-xs font-medium text-[#B45309]">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          No Show
        </span>
      );
  }
}
