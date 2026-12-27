'use client';

import Link from 'next/link';
import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Building2, ChevronRight, MapPin, Search } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { EmptyState, ErrorBanner, LoadingState } from '@/components/StateViews';
import { apiFetch, ApiError } from '@/lib/api';
import { roleHomePath, useAuth } from '@/lib/auth';
import type { Facility } from '@/lib/types';

export default function FacilitiesPage() {
  const { user } = useAuth();
  const [county, setCounty] = useState('');
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadFacilities = useCallback(async (countyFilter: string) => {
    setLoading(true);
    setError(null);
    try {
      const qs = countyFilter.trim()
        ? `?county=${encodeURIComponent(countyFilter.trim())}`
        : '';
      const data = await apiFetch<Facility[]>(`/facilities${qs}`, { auth: false });
      setFacilities(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load clinics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    apiFetch<Facility[]>('/facilities', { auth: false })
      .then((data) => {
        if (!cancelled) setFacilities(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : 'Failed to load clinics.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    void loadFacilities(county);
  }

  return (
    <AppShell
      title="Find Clinics"
      navItems={[
        { href: '/', label: 'Home' },
        { href: '/facilities', label: 'Find Clinics' },
        ...(user ? [{ href: roleHomePath(user.role), label: 'Dashboard' }] : []),
      ]}
    >
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Find a clinic</h1>
          <p className="mt-1 text-sm text-slate-600">
            Search clinics by county to view available healthcare workers and book a visit.
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="county-filter" className="sr-only">
              Filter by county
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="county-filter"
                type="text"
                placeholder="Filter by county (e.g. Nairobi, Kisumu, Mombasa)"
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                className="block w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Search
            </button>
            {county && (
              <button
                type="button"
                onClick={() => {
                  setCounty('');
                  void loadFacilities('');
                }}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Clear
              </button>
            )}
          </div>
        </form>

        {error && <ErrorBanner message={error} onRetry={() => loadFacilities(county)} />}

        {loading ? (
          <LoadingState label="Loading clinics..." />
        ) : facilities.length === 0 ? (
          <EmptyState
            title="No clinics found"
            description={
              county.trim()
                ? `No clinics matched "${county.trim()}". Try another county or clear the filter.`
                : 'No clinics have been registered yet.'
            }
          />
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {facilities.map((facility) => (
              <li key={facility.id}>
                <Link
                  href={`/facilities/${facility.id}`}
                  className="flex h-full items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-teal-600 hover:bg-teal-50/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                      <h2 className="truncate text-base font-semibold text-slate-900">
                        {facility.name}
                      </h2>
                    </div>
                    <p className="flex items-center gap-1.5 text-sm text-slate-600">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                      <span>{facility.county} County</span>
                    </p>
                    {facility.address && (
                      <p className="truncate text-xs text-slate-500">{facility.address}</p>
                    )}
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AppShell>
  );
}
