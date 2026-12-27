'use client';

import { useCallback, useEffect, useState } from 'react';
import { ScheduleManager } from '@/components/ScheduleManager';
import { ErrorBanner } from '@/components/StateViews';
import { TableSkeleton } from '@/components/ui/Skeleton';
import { apiFetch, ApiError } from '@/lib/api';
import type { StaffMe } from '@/lib/types';
import { StaffShell } from '../layout';

export default function StaffHoursPage() {
  const [staffMe, setStaffMe] = useState<StaffMe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMe = useCallback(async () => {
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
    <StaffShell
      title="My Working Hours"
      description="Configure your weekly consultation schedule in Africa/Nairobi time"
      userDisplayName={staffMe?.fullName}
    >
      <div className="mx-auto max-w-4xl space-y-6">
        {error && <ErrorBanner message={error} onRetry={loadMe} />}

        {loading ? (
          <TableSkeleton rows={4} />
        ) : staffMe ? (
          <ScheduleManager staffId={staffMe.id} staffName={staffMe.fullName} />
        ) : null}
      </div>
    </StaffShell>
  );
}
