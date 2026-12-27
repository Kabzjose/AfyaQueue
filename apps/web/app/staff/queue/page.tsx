'use client';

import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { Megaphone, Search, UserPlus } from 'lucide-react';
import { PriorityBadge, QueueStatusBadge } from '@/components/Badges';
import { EmptyState, ErrorBanner } from '@/components/StateViews';
import { Modal } from '@/components/ui/Modal';
import { TableSkeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { apiFetch, ApiError } from '@/lib/api';
import { formatNairobiTime } from '@/lib/datetime';
import type { Priority, QueueEntry, QueueStatus, StaffMe } from '@/lib/types';
import { useQueueSocket } from '@/lib/useQueueSocket';
import { StaffShell } from '../layout';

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
  SKIPPED: [{ next: 'WAITING', label: 'Recall' }],
  DONE: [],
};

const PHONE_REGEX = /^\+254[17]\d{8}$/;

export default function StaffQueueManagementPage() {
  const { showToast } = useToast();
  const [staffMe, setStaffMe] = useState<StaffMe | null>(null);
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [callingNext, setCallingNext] = useState(false);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | QueueStatus>('ALL');

  const [walkInOpen, setWalkInOpen] = useState(false);
  const [walkInName, setWalkInName] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');
  const [walkInPriority, setWalkInPriority] = useState<Priority>('NORMAL');
  const [addingWalkIn, setAddingWalkIn] = useState(false);
  const [walkInError, setWalkInError] = useState<string | null>(null);

  const loadQueue = useCallback(async (silent = false) => {
    if (!silent) setError(null);
    try {
      const data = await apiFetch<QueueEntry[]>('/queue');
      setQueue(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load queue.');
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
      void loadQueue();
    }, 0);
    return () => clearTimeout(id);
  }, [loadQueue]);

  const { connected } = useQueueSocket(
    staffMe?.facilityId,
    useCallback(() => {
      void loadQueue(true);
    }, [loadQueue]),
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return queue.filter((item) => {
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.patient.fullName.toLowerCase().includes(q) ||
        item.patient.phone.toLowerCase().includes(q) ||
        `q-${String(item.ticketNumber).padStart(3, '0')}`.includes(q) ||
        String(item.ticketNumber).includes(q)
      );
    });
  }, [queue, search, statusFilter]);

  async function handleCallNext() {
    setCallingNext(true);
    try {
      const called = await apiFetch<QueueEntry>('/queue/call-next', { method: 'POST' });
      showToast(`Called ticket Q-${String(called.ticketNumber).padStart(3, '0')}.`, 'success');
      await loadQueue(true);
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not call next patient.', 'error');
    } finally {
      setCallingNext(false);
    }
  }

  async function handleStatusChange(id: string, status: QueueStatus) {
    setBusyId(id);
    try {
      await apiFetch(`/queue/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      showToast('Queue status updated.', 'success');
      await loadQueue(true);
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not update status.', 'error');
    } finally {
      setBusyId(null);
    }
  }

  async function handlePriorityChange(id: string, priority: Priority) {
    setBusyId(id);
    try {
      await apiFetch(`/queue/${id}/priority`, {
        method: 'PATCH',
        body: JSON.stringify({ priority }),
      });
      showToast('Priority updated.', 'success');
      await loadQueue(true);
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not update priority.', 'error');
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
      showToast(`Added walk-in ${walkInName.trim()}.`, 'success');
      setWalkInName('');
      setWalkInPhone('');
      setWalkInPriority('NORMAL');
      setWalkInOpen(false);
      await loadQueue(true);
    } catch (err) {
      setWalkInError(err instanceof ApiError ? err.message : 'Could not add walk-in.');
    } finally {
      setAddingWalkIn(false);
    }
  }

  const waitingCount = queue.filter((q) => q.status === 'WAITING').length;

  return (
    <StaffShell
      title="Queue Management"
      description="Manage today's active tickets, triage priorities, and walk-ins"
      userDisplayName={staffMe?.fullName}
      liveConnected={connected}
    >
      <div className="space-y-5">
        {/* Controls */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[#E5EAF0] bg-white p-4 shadow-2xs lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#687386]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search queue by patient name, phone, or ticket"
                placeholder="Search name, phone, or ticket #..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="block w-full rounded-xl border border-[#E5EAF0] bg-[#F5F7FA] py-2 pl-10 pr-3.5 text-sm text-[#172033] placeholder:text-[#687386] focus:border-[#1677E8] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | QueueStatus)}
              className="rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2 text-sm font-medium text-[#172033] focus:border-[#1677E8] focus:outline-none"
            >
              <option value="ALL">All statuses ({queue.length})</option>
              <option value="WAITING">Waiting ({waitingCount})</option>
              <option value="CALLED">Called</option>
              <option value="IN_SERVICE">In Consultation</option>
              <option value="SKIPPED">Skipped</option>
              <option value="DONE">Completed</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setWalkInError(null);
                setWalkInOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2 text-sm font-semibold text-[#172033] hover:bg-[#F5F7FA]"
            >
              <UserPlus className="h-4 w-4 text-[#1677E8]" aria-hidden="true" />
              Walk-in
            </button>
            <button
              type="button"
              disabled={callingNext || waitingCount === 0}
              onClick={handleCallNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1677E8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#125BB5] disabled:opacity-50"
            >
              <Megaphone className="h-4 w-4" aria-hidden="true" />
              {callingNext ? 'Calling...' : 'Call Next'}
            </button>
          </div>
        </div>

        {error && <ErrorBanner message={error} onRetry={() => loadQueue()} />}

        {loading ? (
          <TableSkeleton rows={6} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No matching queue entries"
            description="Adjust your search or status filter, or add a walk-in patient."
          />
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-[#E5EAF0] bg-white shadow-2xs">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5EAF0] bg-[#F5F7FA] text-xs font-semibold uppercase tracking-wide text-[#687386]">
                <tr>
                  <th className="px-5 py-3.5">Ticket</th>
                  <th className="px-5 py-3.5">Patient</th>
                  <th className="px-5 py-3.5">Checked In</th>
                  <th className="px-5 py-3.5">Priority</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF0]">
                {filtered.map((entry) => {
                  const transitions = ALLOWED_TRANSITIONS[entry.status];
                  const isBusy = busyId === entry.id;
                  return (
                    <tr key={entry.id} className="hover:bg-[#F5F7FA]/60">
                      <td className="px-5 py-3.5 font-mono text-base font-bold text-[#1677E8]">
                        Q-{String(entry.ticketNumber).padStart(3, '0')}
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-[#172033]">{entry.patient.fullName}</p>
                        <p className="text-xs text-[#687386]">{entry.patient.phone}</p>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#687386]">
                        {formatNairobiTime(entry.checkedInAt)} EAT
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <PriorityBadge priority={entry.priority} />
                          {entry.status !== 'DONE' && (
                            <select
                              aria-label={`Priority for ticket ${entry.ticketNumber}`}
                              disabled={isBusy}
                              value={entry.priority}
                              onChange={(e) =>
                                handlePriorityChange(entry.id, e.target.value as Priority)
                              }
                              className="rounded-lg border border-[#E5EAF0] bg-white px-2 py-1 text-xs text-[#172033]"
                            >
                              <option value="NORMAL">Normal</option>
                              <option value="PRIORITY">Priority</option>
                              <option value="EMERGENCY">Emergency</option>
                            </select>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <QueueStatusBadge status={entry.status} />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {transitions.length === 0 ? (
                          <span className="text-xs text-[#687386]">Completed</span>
                        ) : (
                          <div className="inline-flex flex-wrap justify-end gap-1.5">
                            {transitions.map((t) => (
                              <button
                                key={t.next}
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleStatusChange(entry.id, t.next)}
                                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50 ${
                                  t.next === 'CALLED' ||
                                  t.next === 'IN_SERVICE' ||
                                  t.next === 'DONE'
                                    ? 'bg-[#1677E8] text-white hover:bg-[#125BB5]'
                                    : 'border border-[#E5EAF0] bg-white text-[#172033] hover:bg-[#F5F7FA]'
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
      </div>

      <Modal
        open={walkInOpen}
        onClose={() => setWalkInOpen(false)}
        title="Register Walk-in Patient"
      >
        <form onSubmit={handleWalkIn} className="space-y-4">
          {walkInError && <ErrorBanner message={walkInError} />}
          <div>
            <label htmlFor="qm-walkin-name" className="block text-xs font-medium text-[#687386]">
              Full name
            </label>
            <input
              id="qm-walkin-name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              value={walkInName}
              onChange={(e) => setWalkInName(e.target.value)}
              className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#172033]"
            />
          </div>
          <div>
            <label htmlFor="qm-walkin-phone" className="block text-xs font-medium text-[#687386]">
              Phone number
            </label>
            <input
              id="qm-walkin-phone"
              type="tel"
              required
              placeholder="+254712345678"
              value={walkInPhone}
              onChange={(e) => setWalkInPhone(e.target.value)}
              className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#172033]"
            />
          </div>
          <div>
            <label htmlFor="qm-walkin-prio" className="block text-xs font-medium text-[#687386]">
              Priority
            </label>
            <select
              id="qm-walkin-prio"
              value={walkInPriority}
              onChange={(e) => setWalkInPriority(e.target.value as Priority)}
              className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#172033]"
            >
              <option value="NORMAL">Normal</option>
              <option value="PRIORITY">Priority</option>
              <option value="EMERGENCY">Emergency</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setWalkInOpen(false)}
              className="rounded-xl border border-[#E5EAF0] px-4 py-2 text-sm font-medium text-[#172033]"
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
