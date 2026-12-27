'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { CalendarPlus, Clock, Ticket, Users, XCircle } from 'lucide-react';
import { AppointmentStatusBadge, QueueStatusBadge } from '@/components/Badges';
import { EmptyState, ErrorBanner } from '@/components/StateViews';
import { ConfirmDialog } from '@/components/ui/Modal';
import { CardSkeleton, TableSkeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { apiFetch, ApiError } from '@/lib/api';
import { formatNairobiDateTime } from '@/lib/datetime';
import type { Facility, PatientAppointment, PatientQueuePosition } from '@/lib/types';
import { useQueueSocket } from '@/lib/useQueueSocket';
import { PatientShell } from './layout';

export default function PatientDashboardPage() {
  const { showToast } = useToast();
  const [queuePositions, setQueuePositions] = useState<PatientQueuePosition[]>([]);
  const [appointments, setAppointments] = useState<PatientAppointment[]>([]);
  const [facilityNames, setFacilityNames] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);

  const loadAll = useCallback(async (silent = false) => {
    if (!silent) setError(null);
    try {
      const [queueData, apptData] = await Promise.all([
        apiFetch<PatientQueuePosition[]>('/queue/mine'),
        apiFetch<PatientAppointment[]>('/appointments/mine'),
      ]);
      setQueuePositions(queueData);
      setAppointments(apptData);

      const neededIds = Array.from(new Set(queueData.map((q) => q.facilityId)));
      if (neededIds.length > 0) {
        const pairs = await Promise.all(
          neededIds.map(async (fid) => {
            try {
              const f = await apiFetch<Facility>(`/facilities/${fid}`, { auth: false });
              return [fid, f.name] as const;
            } catch {
              return [fid, 'Clinic'] as const;
            }
          }),
        );
        setFacilityNames((prev) => ({ ...prev, ...Object.fromEntries(pairs) }));
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load your visits.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadAll();
    }, 0);
    return () => clearTimeout(id);
  }, [loadAll]);

  const activeFacilityId = queuePositions[0]?.facilityId ?? null;
  const { connected } = useQueueSocket(
    activeFacilityId,
    useCallback(() => {
      void loadAll(true);
    }, [loadAll]),
  );

  async function handleConfirmCancel() {
    if (!confirmCancelId) return;
    setCancelling(true);
    try {
      await apiFetch(`/appointments/${confirmCancelId}/cancel`, { method: 'PATCH' });
      showToast('Appointment cancelled.', 'info');
      setConfirmCancelId(null);
      await loadAll(true);
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not cancel appointment.', 'error');
    } finally {
      setCancelling(false);
    }
  }

  return (
    <PatientShell
      title="Live Queue & Visits"
      description="Track your queue ticket in real time and manage your appointments"
      liveConnected={activeFacilityId ? connected : undefined}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-[#687386]">
            {queuePositions.length > 0
              ? 'Your queue position updates automatically without refreshing.'
              : 'Ready for your next clinic visit?'}
          </div>
          <Link
            href="/patient/book"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1677E8] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#125BB5]"
          >
            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            Book Appointment
          </Link>
        </div>

        {error && <ErrorBanner message={error} onRetry={() => loadAll()} />}

        {loading ? (
          <div className="space-y-6">
            <CardSkeleton count={2} />
            <TableSkeleton rows={4} />
          </div>
        ) : (
          <>
            {/* Live Queue Section */}
            <section aria-labelledby="patient-queue-heading" className="space-y-3">
              <h2 id="patient-queue-heading" className="text-base font-semibold text-[#172033]">
                Active Queue Ticket
              </h2>

              {queuePositions.length === 0 ? (
                <EmptyState
                  title="You are not in a queue today"
                  description="Once clinic staff check you in for your appointment or walk-in visit, your ticket number and people ahead will appear here."
                />
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {queuePositions.map((entry) => (
                    <div
                      key={`${entry.facilityId}-${entry.ticketNumber}`}
                      className="rounded-2xl border border-[#E5EAF0] border-t-4 border-t-[#1677E8] bg-white p-6 shadow-2xs"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#1677E8]">
                            {facilityNames[entry.facilityId] ?? 'Clinic Queue'}
                          </p>
                          <div className="mt-2 flex items-center gap-3">
                            <span className="inline-flex items-center gap-2 font-mono text-[44px] font-bold leading-none tracking-tight text-[#172033]">
                              <Ticket className="h-8 w-8 text-[#1677E8]" aria-hidden="true" />
                              Q-{String(entry.ticketNumber).padStart(3, '0')}
                            </span>
                          </div>
                        </div>
                        <QueueStatusBadge status={entry.status} />
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-[#F5F7FA] p-4">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF3FF] text-[#1677E8]">
                            <Users className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-[11px] font-medium text-[#687386]">People Ahead</p>
                            <p className="text-xl font-bold text-[#172033]">{entry.peopleAhead}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#10B981]/10 text-[#10B981]">
                            <Clock className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-[11px] font-medium text-[#687386]">Status</p>
                            <p className="text-xs font-semibold text-[#172033]">
                              {entry.status === 'CALLED'
                                ? 'Proceed to room'
                                : entry.status === 'IN_SERVICE'
                                  ? 'In consultation'
                                  : entry.peopleAhead === 0
                                    ? 'You are next'
                                    : 'Waiting in line'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Appointments History */}
            <section aria-labelledby="patient-appts-heading" className="space-y-3">
              <h2 id="patient-appts-heading" className="text-base font-semibold text-[#172033]">
                My Appointments
              </h2>

              {appointments.length === 0 ? (
                <EmptyState
                  title="No appointments yet"
                  description="Book an appointment at a clinic near you."
                  action={
                    <Link
                      href="/patient/book"
                      className="rounded-xl bg-[#1677E8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#125BB5]"
                    >
                      Book Appointment
                    </Link>
                  }
                />
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-[#E5EAF0] bg-white shadow-2xs">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#E5EAF0] bg-[#F5F7FA] text-xs font-semibold uppercase tracking-wide text-[#687386]">
                      <tr>
                        <th className="px-5 py-3.5">Clinic</th>
                        <th className="px-5 py-3.5">Clinician</th>
                        <th className="px-5 py-3.5">Date &amp; Time (EAT)</th>
                        <th className="px-5 py-3.5">Status</th>
                        <th className="px-5 py-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5EAF0]">
                      {appointments.map((appt) => (
                        <tr key={appt.id} className="hover:bg-[#F5F7FA]/60">
                          <td className="px-5 py-3.5 font-semibold text-[#172033]">
                            {appt.facility.name}
                          </td>
                          <td className="px-5 py-3.5 text-[#172033]">{appt.staff.fullName}</td>
                          <td className="px-5 py-3.5 text-[#687386]">
                            {formatNairobiDateTime(appt.startsAt)}
                          </td>
                          <td className="px-5 py-3.5">
                            <AppointmentStatusBadge status={appt.status} />
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            {appt.status === 'BOOKED' ? (
                              <button
                                type="button"
                                onClick={() => setConfirmCancelId(appt.id)}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EF4444]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-red-50"
                              >
                                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                Cancel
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
            </section>
          </>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(confirmCancelId)}
        onClose={() => setConfirmCancelId(null)}
        onConfirm={handleConfirmCancel}
        title="Cancel appointment"
        message="Are you sure you want to cancel this appointment? Your slot will be released for other patients."
        confirmLabel="Cancel appointment"
        destructive
        loading={cancelling}
      />
    </PatientShell>
  );
}
