'use client';

import { useCallback, useEffect, useState } from 'react';
import { ScheduleManager } from '@/components/ScheduleManager';
import { ErrorBanner, LoadingState } from '@/components/StateViews';
import { apiFetch, ApiError } from '@/lib/api';
import type { StaffMe } from '@/lib/types';

export default function StaffHoursPage() {
  const [staffMe, setStaffMe] = useState<StaffMe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMe = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const me = await apiFetch<StaffMe>('/staff/me');
      setStaffMe(me);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load your staff profile.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadMe();
    }, 0);
    return () => clearTimeout(id);
  }, [loadMe]);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Working Hours</h1>
        <p className="mt-1 text-sm text-slate-600">
          Set your weekly consultation hours in East Africa Time (Africa/Nairobi).
        </p>
      </div>

      {error && <ErrorBanner message={error} onRetry={loadMe} />}

      {loading ? (
        <LoadingState label="Loading your profile..." />
      ) : staffMe ? (
        <ScheduleManager staffId={staffMe.id} staffName={staffMe.fullName} />
      ) : null}
    </div>
  );
}
