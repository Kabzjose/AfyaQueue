'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { CalendarPlus, Radio, Ticket, XCircle } from 'lucide-react';
import { AppointmentStatusBadge, QueueStatusBadge } from '@/components/Badges';
import { EmptyState, ErrorBanner, LoadingState } from '@/components/StateViews';
import { apiFetch, ApiError } from '@/lib/api';
import { formatNairobiDateTime } from '@/lib/datetime';
import type { Facility, PatientAppointment, PatientQueuePosition } from '@/lib/types';
import { useQueueSocket } from '@/lib/useQueueSocket';

export default function PatientDashboardPage() {
  const [queuePositions, setQueuePositions] = useState<PatientQueuePosition[]>([]);
  const [appointments, setAppointments] = useState<PatientAppointment[]>([]);
  const [facilityNames, setFacilityNames] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const loadAll = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setError(null);
    try {
      const [queueData, apptData] = await Promise.all([
        apiFetch<PatientQueuePosition[]>('/queue/mine'),
        apiFetch<PatientAppointment[]>('/appointments/mine'),
      ]);
      setQueuePositions(queueData);
      setAppointments(apptData);

      // Resolve facility names for active queue entries if not already cached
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

  async function handleCancel(id: string) {
    setCancellingId(id);
    setError(null);
    try {
      await apiFetch(`/appointments/${id}/cancel`, { method: 'PATCH' });
      await loadAll(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not cancel appointment.');
    } finally {
      setCancellingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Queue &amp; Visits</h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your live queue position and manage your upcoming appointments.
          </p>
        </div>
        <Link
          href="/patient/book"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          <CalendarPlus className="h-4 w-4" aria-hidden="true" />
          Book appointment
        </Link>
      </div>

      {error && <ErrorBanner message={error} onRetry={() => loadAll()} />}

      {loading ? (
        <LoadingState label="Loading your queue and appointments..." />
      ) : (
        <>
          {/* Live Queue Position */}
          <section aria-labelledby="live-queue-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 id="live-queue-heading" className="text-lg font-semibold text-slate-900">
                Today&apos;s Queue
              </h2>
              {activeFacilityId && (
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600"
                >
                  <Radio
                    className={`h-3.5 w-3.5 ${connected ? 'text-teal-700' : 'text-amber-600'}`}
                    aria-hidden="true"
                  />
                  {connected ? 'Live updates active' : 'Reconnecting...'}
                </span>
              )}
            </div>

            {queuePositions.length === 0 ? (
              <EmptyState
                title="You are not in a queue today"
                description="Once clinic staff check you in for your visit, your ticket number and people ahead will appear here."
              />
            ) : (
              <div className="space-y-3">
                {queuePositions.map((entry) => (
                  <div
                    key={`${entry.facilityId}-${entry.ticketNumber}`}
                    className="rounded-2xl border-2 border-teal-700/20 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">
                          {facilityNames[entry.facilityId] ?? 'Clinic Queue'}
                        </p>
                        <div className="mt-2 flex items-baseline gap-3">
                          <span className="inline-flex items-center gap-1.5 text-4xl font-bold tracking-tight text-slate-900">
                            <Ticket className="h-7 w-7 text-teal-700" aria-hidden="true" />
                            #{entry.ticketNumber}
                          </span>
                          <QueueStatusBadge status={entry.status} />
                        </div>
                      </div>

                      <div className="rounded-xl bg-teal-50 px-4 py-3 text-center">
                        <p className="text-xs font-medium text-teal-900">People ahead</p>
                        <p className="mt-0.5 text-3xl font-bold text-teal-900">
                          {entry.peopleAhead}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-slate-600">
                      {entry.status === 'CALLED'
                        ? 'Your ticket has been called. Please proceed to the consultation room.'
                        : entry.status === 'IN_SERVICE'
                          ? 'You are currently in service.'
                          : entry.peopleAhead === 0
                            ? 'You are next in line. Please stay nearby.'
                            : `${entry.peopleAhead} ${entry.peopleAhead === 1 ? 'person is' : 'people are'} ahead of you. This updates automatically.`}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Appointments */}
          <section aria-labelledby="appointments-heading" className="space-y-3">
            <h2 id="appointments-heading" className="text-lg font-semibold text-slate-900">
              My Appointments
            </h2>

            {appointments.length === 0 ? (
              <EmptyState
                title="No appointments yet"
                description="Book a visit at a clinic near you."
                action={
                  <Link
                    href="/patient/book"
                    className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
                  >
                    Book now
                  </Link>
                }
              />
            ) : (
              <ul className="space-y-3">
                {appointments.map((appt) => (
                  <li
                    key={appt.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-base font-semibold text-slate-900">
                          {appt.facility.name}
                        </p>
                        <AppointmentStatusBadge status={appt.status} />
                      </div>
                      <p className="text-sm text-slate-700">With {appt.staff.fullName}</p>
                      <p className="text-sm font-medium text-slate-600">
                        {formatNairobiDateTime(appt.startsAt)} EAT
                      </p>
                    </div>

                    {appt.status === 'BOOKED' && (
                      <button
                        type="button"
                        disabled={cancellingId === appt.id}
                        onClick={() => handleCancel(appt.id)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                      >
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        {cancellingId === appt.id ? 'Cancelling...' : 'Cancel'}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
