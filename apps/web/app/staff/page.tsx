'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Megaphone, Radio, UserCheck, UserPlus } from 'lucide-react';
import { AppointmentStatusBadge, PriorityBadge, QueueStatusBadge } from '@/components/Badges';
import { EmptyState, ErrorBanner, LoadingState } from '@/components/StateViews';
import { apiFetch, ApiError } from '@/lib/api';
import { formatNairobiTime, todayNairobiDate } from '@/lib/datetime';
import type { Priority, QueueEntry, QueueStatus, StaffDayAppointment, StaffMe } from '@/lib/types';
import { useQueueSocket } from '@/lib/useQueueSocket';

const ALLOWED_TRANSITIONS: Record<QueueStatus, { next: QueueStatus; label: string }[]> = {
  WAITING: [
    { next: 'CALLED', label: 'Call' },
    { next: 'SKIPPED', label: 'Skip' },
  ],
  CALLED: [
    { next: 'IN_SERVICE', label: 'Start service' },
    { next: 'WAITING', label: 'Return to waiting' },
    { next: 'SKIPPED', label: 'Skip' },
  ],
  IN_SERVICE: [{ next: 'DONE', label: 'Mark done' }],
  SKIPPED: [{ next: 'WAITING', label: 'Return to waiting' }],
  DONE: [],
};

const PHONE_REGEX = /^\+254[17]\d{8}$/;

export default function StaffQueuePage() {
  const [staffMe, setStaffMe] = useState<StaffMe | null>(null);
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [appointments, setAppointments] = useState<StaffDayAppointment[]>([]);
  const [apptDate, setApptDate] = useState(todayNairobiDate());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [callingNext, setCallingNext] = useState(false);

  // Walk-in form state
  const [walkInName, setWalkInName] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');
  const [walkInPriority, setWalkInPriority] = useState<Priority>('NORMAL');
  const [addingWalkIn, setAddingWalkIn] = useState(false);
  const [walkInError, setWalkInError] = useState<string | null>(null);

  const loadQueueAndAppts = useCallback(
    async (dateStr: string, silent = false) => {
      if (!silent) setLoading(true);
      setError(null);
      try {
        const [queueData, apptData] = await Promise.all([
          apiFetch<QueueEntry[]>('/queue'),
          apiFetch<StaffDayAppointment[]>(`/appointments?date=${dateStr}`),
        ]);
        setQueue(queueData);
        setAppointments(apptData);
      } catch (err) {
        setError(err instanceof ApiError ? err.message : 'Failed to load queue data.');
      } finally {
        setLoading(false);
      }
    },
    [],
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
      void loadQueueAndAppts(apptDate);
    }, 0);
    return () => clearTimeout(id);
  }, [apptDate, loadQueueAndAppts]);

  const { connected } = useQueueSocket(
    staffMe?.facilityId,
    useCallback(() => {
      void loadQueueAndAppts(apptDate, true);
    }, [apptDate, loadQueueAndAppts]),
  );

  async function handleCallNext() {
    setCallingNext(true);
    setActionError(null);
    try {
      await apiFetch('/queue/call-next', { method: 'POST' });
      await loadQueueAndAppts(apptDate, true);
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : 'Could not call next patient.');
    } finally {
      setCallingNext(false);
    }
  }

  async function handleStatusChange(id: string, status: QueueStatus) {
    setBusyId(id);
    setActionError(null);
    try {
      await apiFetch(`/queue/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      await loadQueueAndAppts(apptDate, true);
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : 'Could not update status.');
    } finally {
      setBusyId(null);
    }
  }

  async function handlePriorityChange(id: string, priority: Priority) {
    setBusyId(id);
    setActionError(null);
    try {
      await apiFetch(`/queue/${id}/priority`, {
        method: 'PATCH',
        body: JSON.stringify({ priority }),
      });
      await loadQueueAndAppts(apptDate, true);
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : 'Could not update priority.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleCheckIn(appointmentId: string) {
    setBusyId(appointmentId);
    setActionError(null);
    try {
      await apiFetch('/queue/check-in', {
        method: 'POST',
        body: JSON.stringify({ appointmentId }),
      });
      await loadQueueAndAppts(apptDate, true);
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : 'Could not check in appointment.');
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
      await apiFetch('/queue/walk-in', {
        method: 'POST',
        body: JSON.stringify({
          fullName: walkInName.trim(),
          phone: trimmedPhone,
          priority: walkInPriority,
        }),
      });
      setWalkInName('');
      setWalkInPhone('');
      setWalkInPriority('NORMAL');
      await loadQueueAndAppts(apptDate, true);
    } catch (err) {
      setWalkInError(err instanceof ApiError ? err.message : 'Could not add walk-in patient.');
    } finally {
      setAddingWalkIn(false);
    }
  }

  const waitingCount = queue.filter((q) => q.status === 'WAITING').length;
  const isToday = apptDate === todayNairobiDate();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Today&apos;s Queue{staffMe ? ` — ${staffMe.fullName}` : ''}
          </h1>
          <div className="mt-1 flex items-center gap-3 text-sm text-slate-600">
            <span>{waitingCount} waiting</span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Radio
                className={`h-3.5 w-3.5 ${connected ? 'text-teal-700' : 'text-amber-600'}`}
                aria-hidden="true"
              />
              {connected ? 'Live sync on' : 'Reconnecting...'}
            </span>
          </div>
        </div>

        <button
          type="button"
          disabled={callingNext || waitingCount === 0}
          onClick={handleCallNext}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          <Megaphone className="h-4 w-4" aria-hidden="true" />
          {callingNext ? 'Calling...' : 'Call next patient'}
        </button>
      </div>

      {error && <ErrorBanner message={error} onRetry={() => loadQueueAndAppts(apptDate)} />}
      {actionError && <ErrorBanner message={actionError} />}

      {loading ? (
        <LoadingState label="Loading today's queue and appointments..." />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left 2 columns: Active Queue */}
          <section aria-labelledby="queue-heading" className="space-y-4 lg:col-span-2">
            <h2 id="queue-heading" className="text-lg font-semibold text-slate-900">
              Queue ({queue.length})
            </h2>

            {queue.length === 0 ? (
              <EmptyState
                title="Queue is empty today"
                description="Check in a booked patient or add a walk-in patient to get started."
              />
            ) : (
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                    <tr>
                      <th className="px-4 py-3">Ticket</th>
                      <th className="px-4 py-3">Patient</th>
                      <th className="px-4 py-3">Priority</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {queue.map((entry) => {
                      const transitions = ALLOWED_TRANSITIONS[entry.status];
                      const isBusy = busyId === entry.id;
                      return (
                        <tr key={entry.id} className="align-top hover:bg-slate-50">
                          <td className="px-4 py-3.5 font-mono text-base font-bold text-slate-900">
                            #{entry.ticketNumber}
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="font-semibold text-slate-900">{entry.patient.fullName}</p>
                            <p className="text-xs text-slate-600">{entry.patient.phone}</p>
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="space-y-1.5">
                              <PriorityBadge priority={entry.priority} />
                              {entry.status !== 'DONE' && (
                                <div>
                                  <label htmlFor={`prio-${entry.id}`} className="sr-only">
                                    Change priority for ticket #{entry.ticketNumber}
                                  </label>
                                  <select
                                    id={`prio-${entry.id}`}
                                    disabled={isBusy}
                                    value={entry.priority}
                                    onChange={(e) =>
                                      handlePriorityChange(entry.id, e.target.value as Priority)
                                    }
                                    className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800 focus:border-teal-700 focus:outline-none"
                                  >
                                    <option value="NORMAL">Normal</option>
                                    <option value="PRIORITY">Priority</option>
                                    <option value="EMERGENCY">Emergency</option>
                                  </select>
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <QueueStatusBadge status={entry.status} />
                          </td>
                          <td className="px-4 py-3.5">
                            {transitions.length === 0 ? (
                              <span className="text-xs text-slate-400">Completed</span>
                            ) : (
                              <div className="flex flex-wrap gap-1.5">
                                {transitions.map((t) => (
                                  <button
                                    key={t.next}
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => handleStatusChange(entry.id, t.next)}
                                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                                      t.next === 'CALLED' ||
                                      t.next === 'IN_SERVICE' ||
                                      t.next === 'DONE'
                                        ? 'bg-teal-700 text-white hover:bg-teal-800'
                                        : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                                    }`}
                                  >
                                    {t.label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Right column: Walk-in + Day's Appointments */}
          <div className="space-y-6">
            {/* Walk-in form */}
            <section
              aria-labelledby="walkin-heading"
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
            >
              <div className="flex items-center gap-2">
                <UserPlus className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <h2 id="walkin-heading" className="text-base font-semibold text-slate-900">
                  Add walk-in patient
                </h2>
              </div>

              {walkInError && <ErrorBanner message={walkInError} />}

              <form onSubmit={handleWalkIn} className="space-y-3">
                <div>
                  <label htmlFor="walkin-name" className="block text-xs font-medium text-slate-700">
                    Full name
                  </label>
                  <input
                    id="walkin-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Brian Otieno"
                    value={walkInName}
                    onChange={(e) => setWalkInName(e.target.value)}
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="walkin-phone"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Phone number
                  </label>
                  <input
                    id="walkin-phone"
                    type="tel"
                    required
                    placeholder="+254712345678"
                    value={walkInPhone}
                    onChange={(e) => setWalkInPhone(e.target.value)}
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="walkin-priority"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Priority
                  </label>
                  <select
                    id="walkin-priority"
                    value={walkInPriority}
                    onChange={(e) => setWalkInPriority(e.target.value as Priority)}
                    className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  >
                    <option value="NORMAL">Normal</option>
                    <option value="PRIORITY">Priority</option>
                    <option value="EMERGENCY">Emergency</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={addingWalkIn}
                  className="w-full rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  {addingWalkIn ? 'Adding...' : 'Add to queue'}
                </button>
              </form>
            </section>

            {/* Day's Appointments */}
            <section aria-labelledby="day-appts-heading" className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 id="day-appts-heading" className="text-base font-semibold text-slate-900">
                  Appointments
                </h2>
                <div>
                  <label htmlFor="appt-date" className="sr-only">
                    Appointment date
                  </label>
                  <input
                    id="appt-date"
                    type="date"
                    value={apptDate}
                    onChange={(e) => setApptDate(e.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-teal-700 focus:outline-none"
                  />
                </div>
              </div>

              {appointments.length === 0 ? (
                <EmptyState
                  title="No appointments for this date"
                  description="Booked appointments for your clinic will appear here."
                />
              ) : (
                <ul className="space-y-2.5">
                  {appointments.map((appt) => (
                    <li
                      key={appt.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {appt.patient.fullName}
                          </p>
                          <p className="text-xs text-slate-600">{appt.patient.phone}</p>
                        </div>
                        <AppointmentStatusBadge status={appt.status} />
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-600">
                        <span>
                          {formatNairobiTime(appt.startsAt)} EAT • {appt.staff.fullName}
                        </span>
                      </div>
                      {appt.status === 'BOOKED' && isToday && (
                        <button
                          type="button"
                          disabled={busyId === appt.id}
                          onClick={() => handleCheckIn(appt.id)}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-50"
                        >
                          <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          {busyId === appt.id ? 'Checking in...' : 'Check in'}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
