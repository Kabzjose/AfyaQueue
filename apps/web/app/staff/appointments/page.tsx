'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Search, UserCheck } from 'lucide-react';
import { AppointmentStatusBadge } from '@/components/Badges';
import { EmptyState, ErrorBanner } from '@/components/StateViews';
import { TableSkeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { apiFetch, ApiError } from '@/lib/api';
import { formatNairobiTime, todayNairobiDate } from '@/lib/datetime';
import type { AppointmentStatus, StaffDayAppointment, StaffMe } from '@/lib/types';
import { useQueueSocket } from '@/lib/useQueueSocket';
import { StaffShell } from '../layout';

export default function StaffAppointmentsPage() {
  const { showToast } = useToast();
  const [staffMe, setStaffMe] = useState<StaffMe | null>(null);
  const [date, setDate] = useState(todayNairobiDate());
  const [appointments, setAppointments] = useState<StaffDayAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | AppointmentStatus>('ALL');

  const loadAppointments = useCallback(async (dateStr: string) => {
    setError(null);
    try {
      const data = await apiFetch<StaffDayAppointment[]>(`/appointments?date=${dateStr}`);
      setAppointments(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load appointments.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    apiFetch<StaffMe>('/staff/me')
      .then(setStaffMe)
      .catch(() => {});
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadAppointments(date);
    }, 0);
    return () => clearTimeout(id);
  }, [date, loadAppointments]);

  const { connected } = useQueueSocket(
    staffMe?.facilityId,
    useCallback(() => {
      void loadAppointments(date);
    }, [date, loadAppointments]),
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return appointments.filter((a) => {
      if (statusFilter !== 'ALL' && a.status !== statusFilter) return false;
      if (!q) return true;
      return (
        a.patient.fullName.toLowerCase().includes(q) ||
        a.patient.phone.toLowerCase().includes(q) ||
        a.staff.fullName.toLowerCase().includes(q)
      );
    });
  }, [appointments, search, statusFilter]);

  async function handleCheckIn(id: string, name: string) {
    setBusyId(id);
    try {
      await apiFetch('/queue/check-in', {
        method: 'POST',
        body: JSON.stringify({ appointmentId: id }),
      });
      showToast(`Checked in ${name} to today's queue.`, 'success');
      await loadAppointments(date);
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not check in patient.', 'error');
    } finally {
      setBusyId(null);
    }
  }

  const isToday = date === todayNairobiDate();

  return (
    <StaffShell
      title="Appointments"
      description="View scheduled clinic visits and check in arriving patients"
      userDisplayName={staffMe?.fullName}
      liveConnected={connected}
    >
      <div className="space-y-5">
        <div className="flex flex-col gap-3 rounded-2xl border border-[#E5EAF0] bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#687386]"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search appointments"
              placeholder="Search patient, phone, or worker..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full rounded-xl border border-[#E5EAF0] bg-[#F5F7FA] py-2 pl-10 pr-3.5 text-sm text-[#172033] placeholder:text-[#687386] focus:border-[#1677E8] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by appointment status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | AppointmentStatus)}
              className="rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm font-medium text-[#172033]"
            >
              <option value="ALL">All statuses</option>
              <option value="BOOKED">Booked</option>
              <option value="CHECKED_IN">Checked In</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>

            <input
              type="date"
              aria-label="Select date"
              value={date}
              onChange={(e) => {
                setLoading(true);
                setDate(e.target.value);
              }}
              className="rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm font-medium text-[#172033]"
            />
          </div>
        </div>

        {error && <ErrorBanner message={error} onRetry={() => loadAppointments(date)} />}

        {loading ? (
          <TableSkeleton rows={5} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No appointments found"
            description="Try selecting another date or clearing your search filter."
          />
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-[#E5EAF0] bg-white shadow-2xs">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5EAF0] bg-[#F5F7FA] text-xs font-semibold uppercase tracking-wide text-[#687386]">
                <tr>
                  <th className="px-5 py-3.5">Time (EAT)</th>
                  <th className="px-5 py-3.5">Patient</th>
                  <th className="px-5 py-3.5">Clinician</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF0]">
                {filtered.map((appt) => (
                  <tr key={appt.id} className="hover:bg-[#F5F7FA]/60">
                    <td className="px-5 py-3.5 font-mono font-semibold text-[#172033]">
                      {formatNairobiTime(appt.startsAt)}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-[#172033]">{appt.patient.fullName}</p>
                      <p className="text-xs text-[#687386]">{appt.patient.phone}</p>
                    </td>
                    <td className="px-5 py-3.5 text-[#172033]">{appt.staff.fullName}</td>
                    <td className="px-5 py-3.5">
                      <AppointmentStatusBadge status={appt.status} />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      {appt.status === 'BOOKED' && isToday ? (
                        <button
                          type="button"
                          disabled={busyId === appt.id}
                          onClick={() => handleCheckIn(appt.id, appt.patient.fullName)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1677E8] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#125BB5] disabled:opacity-50"
                        >
                          <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          {busyId === appt.id ? 'Checking in...' : 'Check In'}
                        </button>
                      ) : (
                        <span className="text-xs text-[#687386]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </StaffShell>
  );
}
