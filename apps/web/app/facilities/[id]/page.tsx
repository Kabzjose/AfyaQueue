'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { ArrowLeft, CalendarPlus, MapPin, UserRound } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { EmptyState, ErrorBanner, LoadingState } from '@/components/StateViews';
import { CardSkeleton } from '@/components/ui/Skeleton';
import { apiFetch, ApiError } from '@/lib/api';
import { roleHomePath, useAuth } from '@/lib/auth';
import type { Facility, FacilityStaffMember } from '@/lib/types';

function FacilityDetailContent() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [facility, setFacility] = useState<Facility | null>(null);
  const [staff, setStaff] = useState<FacilityStaffMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [fac, workers] = await Promise.all([
        apiFetch<Facility>(`/facilities/${id}`, { auth: false }),
        apiFetch<FacilityStaffMember[]>(`/facilities/${id}/staff`, { auth: false }),
      ]);
      setFacility(fac);
      setStaff(workers);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load clinic details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      apiFetch<Facility>(`/facilities/${id}`, { auth: false }),
      apiFetch<FacilityStaffMember[]>(`/facilities/${id}/staff`, { auth: false }),
    ])
      .then(([fac, workers]) => {
        if (!cancelled) {
          setFacility(fac);
          setStaff(workers);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : 'Failed to load clinic details.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <AppShell
      title="Clinic Details"
      publicTopBar
      navItems={[
        { href: '/', label: 'Home' },
        { href: '/facilities', label: 'Find Clinics' },
        ...(user ? [{ href: roleHomePath(user.role), label: 'Dashboard' }] : []),
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <Link
          href="/facilities"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677E8] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to clinics
        </Link>

        {error && <ErrorBanner message={error} onRetry={loadData} />}

        {loading ? (
          <CardSkeleton count={2} />
        ) : facility ? (
          <>
            <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-2xs">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h1 className="text-2xl font-semibold text-[#172033]">{facility.name}</h1>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-[#687386]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {facility.county} County
                      {facility.address ? ` — ${facility.address}` : ''}
                    </span>
                  </p>
                </div>

                {user?.role === 'PATIENT' ? (
                  <Link
                    href={`/patient/book?facilityId=${facility.id}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1677E8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#125BB5]"
                  >
                    <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                    Book appointment
                  </Link>
                ) : !user ? (
                  <Link
                    href="/login"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1677E8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#125BB5]"
                  >
                    Sign in to book
                  </Link>
                ) : null}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-[#172033]">Healthcare workers</h2>
              {staff.length === 0 ? (
                <EmptyState
                  title="No active workers listed"
                  description="This clinic does not have any active healthcare workers available for booking yet."
                />
              ) : (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {staff.map((worker) => (
                    <li
                      key={worker.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#E5EAF0] bg-white p-4 shadow-2xs"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF3FF] text-[#1677E8]">
                          <UserRound className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#172033]">{worker.fullName}</p>
                          <p className="text-xs text-[#687386]">
                            {worker.title || 'Healthcare Worker'}
                          </p>
                        </div>
                      </div>

                      {user?.role === 'PATIENT' && (
                        <Link
                          href={`/patient/book?facilityId=${facility.id}&staffId=${worker.id}`}
                          className="rounded-xl border border-[#1677E8]/30 bg-[#EAF3FF] px-3 py-1.5 text-xs font-semibold text-[#1677E8] hover:bg-[#1677E8] hover:text-white transition-colors"
                        >
                          Book
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        ) : null}
      </div>
    </AppShell>
  );
}

export default function FacilityDetailPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading clinic details..." />}>
      <FacilityDetailContent />
    </Suspense>
  );
}
