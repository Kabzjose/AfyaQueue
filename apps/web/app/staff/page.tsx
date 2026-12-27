'use client';

import Link from 'next/link';
import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BellRing,
  CalendarCheck,
  CheckCircle2,
  Clock,
  FastForward,
  Megaphone,
  RotateCcw,
  ShieldAlert,
  Stethoscope,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { PriorityBadge, QueueStatusBadge } from '@/components/Badges';
import { EmptyState, ErrorBanner } from '@/components/StateViews';
import { Modal } from '@/components/ui/Modal';
import { QueueNumberCard } from '@/components/ui/QueueNumberCard';
import { CardSkeleton, TableSkeleton } from '@/components/ui/Skeleton';
import { StatCard } from '@/components/ui/StatCard';
import { useToast } from '@/components/ui/Toast';
import { apiFetch, ApiError } from '@/lib/api';
import { formatNairobiTime, todayNairobiDate } from '@/lib/datetime';
import type { Priority, QueueEntry, QueueStatus, StaffDayAppointment, StaffMe } from '@/lib/types';
import { useQueueSocket } from '@/lib/useQueueSocket';
import { StaffShell } from './layout';

const PHONE_REGEX = /^\+254[17]\d{8}$/;

function formatTicket(n: number): string {
  return `Q-${String(n).padStart(3, '0')}`;
}

export default function StaffLiveMonitorPage() {
  const { showToast } = useToast();
  const [staffMe, setStaffMe] = useState<StaffMe | null>(null);
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [appointments, setAppointments] = useState<StaffDayAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [callingNext, setCallingNext] = useState(false);

  // Walk-in modal
  const [walkInOpen, setWalkInOpen] = useState(false);
  const [walkInName, setWalkInName] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');
  const [walkInPriority, setWalkInPriority] = useState<Priority>('NORMAL');
  const [addingWalkIn, setAddingWalkIn] = useState(false);
  const [walkInError, setWalkInError] = useState<string | null>(null);

  const today = todayNairobiDate();

  const loadData = useCallback(
    async (silent = false) => {
      if (!silent) setError(null);
      try {
        const [queueData, apptData] = await Promise.all([
          apiFetch<QueueEntry[]>('/queue'),
          apiFetch<StaffDayAppointment[]>(`/appointments?date=${today}`),
        ]);
        setQueue(queueData);
        setAppointments(apptData);
      } catch (err) {
        const msg = err instanceof ApiError ? err.message : 'Failed to load live monitor data.';
        setError(msg);
      } finally {
        setLoading(false);
      }
    },
    [today],
  );

  useEffect(() => {
    let cancelled = false;
    apiFetch<StaffMe>('/staff/me')
      .then((me) => {
        if (!cancelled) setStaffMe(me);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : 'Failed to load staff profile.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadData();
    }, 0);
    return () => clearTimeout(id);
  }, [loadData]);

  const { connected } = useQueueSocket(
    staffMe?.facilityId,
    useCallback(() => {
      void loadData(true);
    }, [loadData]),
  );

  const calledEntry = useMemo(() => queue.find((q) => q.status === 'CALLED') ?? null, [queue]);
  const inServiceEntry = useMemo(
    () => queue.find((q) => q.status === 'IN_SERVICE') ?? null,
    [queue],
  );
  const waitingEntries = useMemo(() => queue.filter((q) => q.status === 'WAITING'), [queue]);
  const priorityWaiting = useMemo(
    () => waitingEntries.filter((q) => q.priority === 'EMERGENCY' || q.priority === 'PRIORITY'),
    [waitingEntries],
  );
  const normalWaiting = useMemo(
    () => waitingEntries.filter((q) => q.priority === 'NORMAL'),
    [waitingEntries],
  );
  const skippedEntries = useMemo(() => queue.filter((q) => q.status === 'SKIPPED'), [queue]);
  const doneCount = useMemo(() => queue.filter((q) => q.status === 'DONE').length, [queue]);
  const bookedAppts = useMemo(
    () => appointments.filter((a) => a.status === 'BOOKED'),
    [appointments],
  );
  const nextWaiting = waitingEntries[0] ?? null;

  async function handleCallNext() {
    setCallingNext(true);
    try {
      const called = await apiFetch<QueueEntry>('/queue/call-next', { method: 'POST' });
      showToast(`Called ticket ${formatTicket(called.ticketNumber)}.`, 'success');
      await loadData(true);
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not call next patient.', 'error');
    } finally {
      setCallingNext(false);
    }
  }

  async function handleStatusChange(id: string, status: QueueStatus, ticketNum?: number) {
    setBusyId(id);
    try {
      await apiFetch(`/queue/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      showToast(
        ticketNum ? `Updated ${formatTicket(ticketNum)} to ${status.replace('_', ' ').toLowerCase()}.` : 'Queue status updated.',
        'success',
      );
      await loadData(true);
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not update status.', 'error');
    } finally {
      setBusyId(null);
    }
  }

  async function handleCheckIn(appointmentId: string, patientName: string) {
    setBusyId(appointmentId);
    try {
      const entry = await apiFetch<QueueEntry>('/queue/check-in', {
        method: 'POST',
        body: JSON.stringify({ appointmentId }),
      });
      showToast(
        `Checked in ${patientName} as ${formatTicket(entry.ticketNumber)}.`,
        'success',
      );
      await loadData(true);
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not check in patient.', 'error');
    } finally {
      setBusyId(null);
    }
  }

  async function handleWalkIn(e: FormEvent) {
    e.preventDefault();
    setWalkInError(null);
    const trimmedPhone = walkInPhone.trim();
    if (!PHONE_REGEX.test(trimmedPhone)) {
      setWalkInError('Phone must be +2547XXXXXXXX or +2541XXXXXXXX.');
      return;
    }

    setAddingWalkIn(true);
    try {
      const entry = await apiFetch<QueueEntry>('/queue/walk-in', {
        method: 'POST',
        body: JSON.stringify({
          fullName: walkInName.trim(),
          phone: trimmedPhone,
          priority: walkInPriority,
        }),
      });
      showToast(
        `Added walk-in ${walkInName.trim()} (${formatTicket(entry.ticketNumber)}).`,
        'success',
      );
      setWalkInName('');
      setWalkInPhone('');
      setWalkInPriority('NORMAL');
      setWalkInOpen(false);
      await loadData(true);
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Could not add walk-in patient.';
      setWalkInError(msg);
    } finally {
      setAddingWalkIn(false);
    }
  }

  return (
    <StaffShell
      title="Live Monitor"
      description="Real-time clinic queue overview and patient flow"
      userDisplayName={staffMe?.fullName}
      liveConnected={connected}
      showFullscreen
    >
      <div className="space-y-6">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={callingNext || waitingEntries.length === 0}
              onClick={handleCallNext}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1677E8] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#125BB5] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Megaphone className="h-4 w-4" aria-hidden="true" />
              {callingNext ? 'Calling...' : 'Call Next Patient'}
            </button>
            <button
              type="button"
              onClick={() => {
                setWalkInError(null);
                setWalkInOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-4 py-2.5 text-sm font-semibold text-[#172033] hover:bg-[#F5F7FA]"
            >
              <UserPlus className="h-4 w-4 text-[#1677E8]" aria-hidden="true" />
              Register Walk-in
            </button>
          </div>

          <Link
            href="/staff/queue"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677E8] hover:text-[#125BB5]"
          >
            Full Queue Table
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {error && <ErrorBanner message={error} onRetry={() => loadData()} />}

        {loading ? (
          <div className="space-y-6">
            <CardSkeleton count={3} />
            <TableSkeleton rows={4} />
          </div>
        ) : (
          <>
            {/* KPI Summary Row */}
            <section aria-label="Queue statistics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Patients Waiting"
                value={waitingEntries.length}
                sublabel={`${priorityWaiting.length} priority / emergency`}
                icon={Clock}
                accent="blue"
              />
              <StatCard
                label="Active Consultation"
                value={(calledEntry ? 1 : 0) + (inServiceEntry ? 1 : 0)}
                sublabel={inServiceEntry ? `${formatTicket(inServiceEntry.ticketNumber)} in service` : 'Ready for next'}
                icon={Stethoscope}
                accent="teal"
              />
              <StatCard
                label="Completed Today"
                value={doneCount}
                sublabel="Finished visits"
                icon={CheckCircle2}
                accent="green"
              />
              <StatCard
                label="Pending Check-ins"
                value={bookedAppts.length}
                sublabel="Today's booked appointments"
                icon={CalendarCheck}
                accent="amber"
              />
            </section>

            {/* Currently Serving Section (3 prominent cards) */}
            <section aria-labelledby="currently-serving-heading" className="space-y-3">
              <div className="flex items-center justify-between">
                <h2
                  id="currently-serving-heading"
                  className="text-base font-semibold text-[#172033] sm:text-lg"
                >
                  Currently Serving
                </h2>
                <span className="text-xs font-medium text-[#687386]">
                  Auto-updates via WebSocket
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <QueueNumberCard
                  title="Calling Now"
                  subtitle="Proceed to consultation"
                  ticketNumber={calledEntry ? formatTicket(calledEntry.ticketNumber) : null}
                  patientName={calledEntry?.patient.fullName}
                  statusLabel={calledEntry ? 'Calling now' : 'No patient called'}
                  accent="blue"
                  icon={Megaphone}
                  pulse={Boolean(calledEntry)}
                  action={
                    calledEntry && (
                      <button
                        type="button"
                        disabled={busyId === calledEntry.id}
                        onClick={() =>
                          handleStatusChange(
                            calledEntry.id,
                            'IN_SERVICE',
                            calledEntry.ticketNumber,
                          )
                        }
                        className="rounded-lg bg-[#1677E8] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#125BB5] disabled:opacity-50"
                      >
                        Start Service
                      </button>
                    )
                  }
                />

                <QueueNumberCard
                  title="In Consultation"
                  subtitle="Active clinical visit"
                  ticketNumber={inServiceEntry ? formatTicket(inServiceEntry.ticketNumber) : null}
                  patientName={inServiceEntry?.patient.fullName}
                  statusLabel={inServiceEntry ? 'In consultation' : 'Room available'}
                  accent="teal"
                  icon={Stethoscope}
                  pulse={Boolean(inServiceEntry)}
                  action={
                    inServiceEntry && (
                      <button
                        type="button"
                        disabled={busyId === inServiceEntry.id}
                        onClick={() =>
                          handleStatusChange(
                            inServiceEntry.id,
                            'DONE',
                            inServiceEntry.ticketNumber,
                          )
                        }
                        className="rounded-lg bg-[#14B8A6] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#0F766E] disabled:opacity-50"
                      >
                        Mark Done
                      </button>
                    )
                  }
                />

                <QueueNumberCard
                  title="Next in Line"
                  subtitle="Highest priority waiting"
                  ticketNumber={nextWaiting ? formatTicket(nextWaiting.ticketNumber) : null}
                  patientName={nextWaiting?.patient.fullName}
                  statusLabel={
                    nextWaiting
                      ? `${nextWaiting.priority.charAt(0) + nextWaiting.priority.slice(1).toLowerCase()} priority`
                      : 'Queue clear'
                  }
                  accent="green"
                  icon={BellRing}
                  action={
                    nextWaiting && (
                      <button
                        type="button"
                        disabled={callingNext}
                        onClick={handleCallNext}
                        className="rounded-lg bg-[#10B981] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#047857] disabled:opacity-50"
                      >
                        Call Next
                      </button>
                    )
                  }
                />
              </div>
            </section>

            {/* Waiting Queues Section */}
            <section aria-labelledby="waiting-queues-heading" className="space-y-3">
              <h2
                id="waiting-queues-heading"
                className="text-base font-semibold text-[#172033] sm:text-lg"
              >
                Waiting Queues
              </h2>

              <div className="grid gap-4 md:grid-cols-3">
                {/* Priority & Emergency Lane */}
                <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs">
                  <div className="flex items-center justify-between border-b border-[#E5EAF0] pb-3">
                    <div className="flex items-center gap-2">
                      <ShieldAlert className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                      <h3 className="text-sm font-semibold text-[#172033]">
                        Priority &amp; Emergency
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#EF4444]/10 px-2.5 py-0.5 text-xs font-semibold text-[#B91C1C]">
                      {priorityWaiting.length} waiting
                    </span>
                  </div>

                  {priorityWaiting.length === 0 ? (
                    <p className="py-6 text-center text-xs text-[#687386]">
                      No priority or emergency patients waiting.
                    </p>
                  ) : (
                    <ul className="mt-3 divide-y divide-[#E5EAF0]">
                      {priorityWaiting.slice(0, 6).map((item, idx) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-2 py-2.5"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-sm font-bold text-[#172033]">
                                {formatTicket(item.ticketNumber)}
                              </span>
                              {idx === 0 && (
                                <span className="rounded bg-[#EAF3FF] px-1.5 py-0.5 text-[10px] font-semibold text-[#1677E8]">
                                  NEXT
                                </span>
                              )}
                            </div>
                            <p className="truncate text-xs text-[#687386]">
                              {item.patient.fullName}
                            </p>
                          </div>
                          <PriorityBadge priority={item.priority} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Standard Waiting Lane */}
                <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs">
                  <div className="flex items-center justify-between border-b border-[#E5EAF0] pb-3">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-[#1677E8]" aria-hidden="true" />
                      <h3 className="text-sm font-semibold text-[#172033]">Standard Waiting</h3>
                    </div>
                    <span className="rounded-full bg-[#EAF3FF] px-2.5 py-0.5 text-xs font-semibold text-[#1677E8]">
                      {normalWaiting.length} waiting
                    </span>
                  </div>

                  {normalWaiting.length === 0 ? (
                    <p className="py-6 text-center text-xs text-[#687386]">
                      No standard patients waiting.
                    </p>
                  ) : (
                    <ul className="mt-3 divide-y divide-[#E5EAF0]">
                      {normalWaiting.slice(0, 6).map((item, idx) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-2 py-2.5"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-sm font-bold text-[#172033]">
                                {formatTicket(item.ticketNumber)}
                              </span>
                              {idx === 0 && priorityWaiting.length === 0 && (
                                <span className="rounded bg-[#EAF3FF] px-1.5 py-0.5 text-[10px] font-semibold text-[#1677E8]">
                                  NEXT
                                </span>
                              )}
                            </div>
                            <p className="truncate text-xs text-[#687386]">
                              {item.patient.fullName}
                            </p>
                          </div>
                          <span className="text-xs font-medium text-[#687386]">
                            Pos #{idx + 1 + priorityWaiting.length}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Skipped / Recall Lane */}
                <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs">
                  <div className="flex items-center justify-between border-b border-[#E5EAF0] pb-3">
                    <div className="flex items-center gap-2">
                      <FastForward className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                      <h3 className="text-sm font-semibold text-[#172033]">Skipped / Recall</h3>
                    </div>
                    <span className="rounded-full bg-[#F59E0B]/10 px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
                      {skippedEntries.length} skipped
                    </span>
                  </div>

                  {skippedEntries.length === 0 ? (
                    <p className="py-6 text-center text-xs text-[#687386]">
                      No skipped patients awaiting recall.
                    </p>
                  ) : (
                    <ul className="mt-3 divide-y divide-[#E5EAF0]">
                      {skippedEntries.slice(0, 6).map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-2 py-2.5"
                        >
                          <div className="min-w-0">
                            <span className="font-mono text-sm font-bold text-[#172033]">
                              {formatTicket(item.ticketNumber)}
                            </span>
                            <p className="truncate text-xs text-[#687386]">
                              {item.patient.fullName}
                            </p>
                          </div>
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={() =>
                              handleStatusChange(item.id, 'WAITING', item.ticketNumber)
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF0] bg-white px-2.5 py-1 text-xs font-semibold text-[#172033] hover:bg-[#F5F7FA]"
                          >
                            <RotateCcw className="h-3 w-3" aria-hidden="true" />
                            Recall
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </section>

            {/* Bottom Grid: Pending Check-ins & Queue Notices */}
            <section className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs lg:col-span-2">
                <div className="flex items-center justify-between border-b border-[#E5EAF0] pb-3.5">
                  <div>
                    <h2 className="text-base font-semibold text-[#172033]">
                      Today&apos;s Appointments Ready for Check-in
                    </h2>
                    <p className="text-xs text-[#687386]">
                      Check in arriving patients to assign a live queue ticket
                    </p>
                  </div>
                  <Link
                    href="/staff/appointments"
                    className="text-xs font-semibold text-[#1677E8] hover:underline"
                  >
                    View all
                  </Link>
                </div>

                {bookedAppts.length === 0 ? (
                  <div className="pt-4">
                    <EmptyState
                      title="No pending check-ins"
                      description="All booked appointments for today have been checked in or completed."
                    />
                  </div>
                ) : (
                  <ul className="divide-y divide-[#E5EAF0]">
                    {bookedAppts.slice(0, 6).map((appt) => (
                      <li
                        key={appt.id}
                        className="flex flex-wrap items-center justify-between gap-3 py-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#172033]">
                            {appt.patient.fullName}
                          </p>
                          <p className="text-xs text-[#687386]">
                            {formatNairobiTime(appt.startsAt)} EAT • {appt.staff.fullName} •{' '}
                            {appt.patient.phone}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={busyId === appt.id}
                          onClick={() => handleCheckIn(appt.id, appt.patient.fullName)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1677E8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#125BB5] disabled:opacity-50"
                        >
                          <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          {busyId === appt.id ? 'Checking in...' : 'Check In'}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Queue Status & Notices */}
              <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs space-y-4">
                <h2 className="text-base font-semibold text-[#172033]">Queue Status &amp; Notices</h2>
                <div className="space-y-3 text-sm">
                  <div className="rounded-xl bg-[#F5F7FA] p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#687386]">
                      Real-time Sync
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#172033]">
                      {connected
                        ? 'Connected to live facility updates.'
                        : 'Reconnecting to live updates...'}
                    </p>
                  </div>

                  {priorityWaiting.length > 0 && (
                    <div className="rounded-xl border border-[#EF4444]/20 bg-[#EF4444]/5 p-3.5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#B91C1C]">
                        Priority Alert
                      </p>
                      <p className="mt-1 text-sm text-[#172033]">
                        {priorityWaiting.length} priority/emergency{' '}
                        {priorityWaiting.length === 1 ? 'patient is' : 'patients are'} waiting.
                      </p>
                    </div>
                  )}

                  {calledEntry && (
                    <div className="rounded-xl border border-[#1677E8]/20 bg-[#EAF3FF] p-3.5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#125BB5]">
                        Active Call
                      </p>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-[#172033]">
                          {formatTicket(calledEntry.ticketNumber)}
                        </span>
                        <QueueStatusBadge status={calledEntry.status} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      {/* Walk-in Modal */}
      <Modal
        open={walkInOpen}
        onClose={() => setWalkInOpen(false)}
        title="Register Walk-in Patient"
        description="Assign a queue ticket immediately for a patient without an appointment."
      >
        <form onSubmit={handleWalkIn} className="space-y-4">
          {walkInError && <ErrorBanner message={walkInError} />}

          <div>
            <label htmlFor="modal-walkin-name" className="block text-xs font-medium text-[#687386]">
              Patient full name
            </label>
            <input
              id="modal-walkin-name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              placeholder="Brian Otieno"
              value={walkInName}
              onChange={(e) => setWalkInName(e.target.value)}
              className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
            />
          </div>

          <div>
            <label htmlFor="modal-walkin-phone" className="block text-xs font-medium text-[#687386]">
              Phone number
            </label>
            <input
              id="modal-walkin-phone"
              type="tel"
              required
              placeholder="+254712345678"
              value={walkInPhone}
              onChange={(e) => setWalkInPhone(e.target.value)}
              className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
            />
          </div>

          <div>
            <label
              htmlFor="modal-walkin-priority"
              className="block text-xs font-medium text-[#687386]"
            >
              Triage priority
            </label>
            <select
              id="modal-walkin-priority"
              value={walkInPriority}
              onChange={(e) => setWalkInPriority(e.target.value as Priority)}
              className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none"
            >
              <option value="NORMAL">Normal</option>
              <option value="PRIORITY">Priority</option>
              <option value="EMERGENCY">Emergency</option>
            </select>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setWalkInOpen(false)}
              className="rounded-xl border border-[#E5EAF0] bg-white px-4 py-2 text-sm font-medium text-[#172033] hover:bg-[#F5F7FA]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={addingWalkIn}
              className="rounded-xl bg-[#1677E8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#125BB5] disabled:opacity-60"
            >
              {addingWalkIn ? 'Adding...' : 'Add to Queue'}
            </button>
          </div>
        </form>
      </Modal>
    </StaffShell>
  );
}
