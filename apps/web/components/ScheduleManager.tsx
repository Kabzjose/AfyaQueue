'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { EmptyState, ErrorBanner } from '@/components/StateViews';
import { TableSkeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { apiFetch, ApiError } from '@/lib/api';
import { minutesToTimeString, timeStringToMinutes, WEEKDAYS } from '@/lib/datetime';
import type { Schedule } from '@/lib/types';

export function ScheduleManager({
  staffId,
  staffName,
}: {
  staffId: string;
  staffName?: string;
}) {
  const { showToast } = useToast();
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [weekday, setWeekday] = useState(1);
  const [startTime, setStartTime] = useState('08:00');
  const [endTime, setEndTime] = useState('17:00');
  const [slotMinutes, setSlotMinutes] = useState(20);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const fetchSchedules = useCallback(async () => {
    setError(null);
    try {
      const data = await apiFetch<Schedule[]>(`/staff/${staffId}/schedules`);
      setSchedules(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load schedules.');
    } finally {
      setLoading(false);
    }
  }, [staffId]);

  useEffect(() => {
    const id = setTimeout(() => {
      void fetchSchedules();
    }, 0);
    return () => clearTimeout(id);
  }, [fetchSchedules]);

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    const startMinute = timeStringToMinutes(startTime);
    const endMinute = timeStringToMinutes(endTime);
    if (endMinute <= startMinute) {
      setFormError('End time must be after start time.');
      return;
    }

    setSaving(true);
    try {
      await apiFetch(`/staff/${staffId}/schedules`, {
        method: 'POST',
        body: JSON.stringify({ weekday, startMinute, endMinute, slotMinutes }),
      });
      showToast('Working hours added.', 'success');
      await fetchSchedules();
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Could not add schedule.';
      setFormError(msg);
      showToast(msg, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setError(null);
    try {
      await apiFetch(`/schedules/${id}`, { method: 'DELETE' });
      showToast('Schedule block removed.', 'info');
      await fetchSchedules();
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Could not delete schedule.';
      setError(msg);
      showToast(msg, 'error');
    }
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs space-y-4"
      >
        <h2 className="text-base font-semibold text-[#172033]">
          Add consultation hours{staffName ? ` for ${staffName}` : ''}
        </h2>

        {formError && <ErrorBanner message={formError} />}

        <div className="grid gap-4 sm:grid-cols-4">
          <div>
            <label htmlFor="sched-day" className="block text-xs font-medium text-[#687386]">
              Day of week
            </label>
            <select
              id="sched-day"
              value={weekday}
              onChange={(e) => setWeekday(Number(e.target.value))}
              className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
            >
              {WEEKDAYS.map((label, idx) => (
                <option key={label} value={idx}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sched-start" className="block text-xs font-medium text-[#687386]">
              Start time (EAT)
            </label>
            <input
              id="sched-start"
              type="time"
              required
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
            />
          </div>

          <div>
            <label htmlFor="sched-end" className="block text-xs font-medium text-[#687386]">
              End time (EAT)
            </label>
            <input
              id="sched-end"
              type="time"
              required
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
            />
          </div>

          <div>
            <label htmlFor="sched-slot" className="block text-xs font-medium text-[#687386]">
              Slot length (mins)
            </label>
            <input
              id="sched-slot"
              type="number"
              required
              min={5}
              max={120}
              value={slotMinutes}
              onChange={(e) => setSlotMinutes(Number(e.target.value))}
              className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-[#1677E8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#125BB5] disabled:opacity-60"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {saving ? 'Saving...' : 'Add hours'}
        </button>
      </form>

      {error && <ErrorBanner message={error} onRetry={fetchSchedules} />}

      {loading ? (
        <TableSkeleton rows={4} />
      ) : schedules.length === 0 ? (
        <EmptyState
          title="No working hours configured"
          description="Add weekly consultation blocks above so patients can book available slots."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-2xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E5EAF0] bg-[#F5F7FA] text-xs font-semibold uppercase tracking-wide text-[#687386]">
              <tr>
                <th className="px-5 py-3.5">Day</th>
                <th className="px-5 py-3.5">Hours (EAT)</th>
                <th className="px-5 py-3.5">Slot duration</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF0]">
              {schedules.map((s) => (
                <tr key={s.id} className="hover:bg-[#F5F7FA]/60">
                  <td className="px-5 py-3.5 font-medium text-[#172033]">{WEEKDAYS[s.weekday]}</td>
                  <td className="px-5 py-3.5 font-mono text-[#172033]">
                    {minutesToTimeString(s.startMinute)} – {minutesToTimeString(s.endMinute)}
                  </td>
                  <td className="px-5 py-3.5 text-[#687386]">{s.slotMinutes} mins</td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(s.id)}
                      aria-label={`Remove ${WEEKDAYS[s.weekday]} ${minutesToTimeString(s.startMinute)} schedule`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#EF4444]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
