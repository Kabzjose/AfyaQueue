'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { apiFetch, ApiError } from '@/lib/api';
import { minutesToTimeString, timeStringToMinutes, WEEKDAYS } from '@/lib/datetime';
import type { Schedule } from '@/lib/types';
import { EmptyState, ErrorBanner, LoadingState } from './StateViews';

export function ScheduleManager({
  staffId,
  staffName,
}: {
  staffId: string;
  staffName?: string;
}) {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [weekday, setWeekday] = useState(1); // Monday
  const [startTime, setStartTime] = useState('08:00');
  const [endTime, setEndTime] = useState('17:00');
  const [slotMinutes, setSlotMinutes] = useState(20);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const fetchSchedules = useCallback(async () => {
    setLoading(true);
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
        body: JSON.stringify({
          weekday,
          startMinute,
          endMinute,
          slotMinutes,
        }),
      });
      await fetchSchedules();
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : 'Could not add schedule.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setError(null);
    try {
      await apiFetch(`/schedules/${id}`, { method: 'DELETE' });
      await fetchSchedules();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not delete schedule.');
    }
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
      >
        <h2 className="text-base font-semibold text-slate-900">
          Add working hours{staffName ? ` for ${staffName}` : ''}
        </h2>

        {formError && <ErrorBanner message={formError} />}

        <div className="grid gap-4 sm:grid-cols-4">
          <div>
            <label htmlFor="sched-day" className="block text-sm font-medium text-slate-800">
              Day of week
            </label>
            <select
              id="sched-day"
              value={weekday}
              onChange={(e) => setWeekday(Number(e.target.value))}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
            >
              {WEEKDAYS.map((label, idx) => (
                <option key={label} value={idx}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sched-start" className="block text-sm font-medium text-slate-800">
              Start time (EAT)
            </label>
            <input
              id="sched-start"
              type="time"
              required
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
            />
          </div>

          <div>
            <label htmlFor="sched-end" className="block text-sm font-medium text-slate-800">
              End time (EAT)
            </label>
            <input
              id="sched-end"
              type="time"
              required
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
            />
          </div>

          <div>
            <label htmlFor="sched-slot" className="block text-sm font-medium text-slate-800">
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
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          {saving ? 'Saving...' : 'Add hours'}
        </button>
      </form>

      {error && <ErrorBanner message={error} onRetry={fetchSchedules} />}

      {loading ? (
        <LoadingState label="Loading working hours..." />
      ) : schedules.length === 0 ? (
        <EmptyState
          title="No working hours set"
          description="Add a weekly schedule block above so patients can book appointment slots."
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr>
                <th className="px-4 py-3">Day</th>
                <th className="px-4 py-3">Hours (EAT)</th>
                <th className="px-4 py-3">Slot duration</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {schedules.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-900">{WEEKDAYS[s.weekday]}</td>
                  <td className="px-4 py-3 font-mono text-slate-700">
                    {minutesToTimeString(s.startMinute)} – {minutesToTimeString(s.endMinute)}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{s.slotMinutes} mins</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(s.id)}
                      aria-label={`Remove ${WEEKDAYS[s.weekday]} ${minutesToTimeString(s.startMinute)} schedule`}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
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
