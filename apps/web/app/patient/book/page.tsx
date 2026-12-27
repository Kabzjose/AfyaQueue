'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CalendarCheck, CheckCircle2 } from 'lucide-react';
import { EmptyState, ErrorBanner, LoadingState } from '@/components/StateViews';
import { useToast } from '@/components/ui/Toast';
import { apiFetch, ApiError } from '@/lib/api';
import { formatNairobiTime, todayNairobiDate } from '@/lib/datetime';
import type { Facility, FacilityStaffMember } from '@/lib/types';
import { PatientShell } from '../layout';

function BookAppointmentContent() {
  const router = useRouter();
  const { showToast } = useToast();
  const searchParams = useSearchParams();
  const initialFacilityId = searchParams.get('facilityId') ?? '';
  const initialStaffId = searchParams.get('staffId') ?? '';

  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loadingFacilities, setLoadingFacilities] = useState(true);
  const [facilityId, setFacilityId] = useState(initialFacilityId);

  const [staffList, setStaffList] = useState<FacilityStaffMember[]>([]);
  const [loadingStaff, setLoadingStaff] = useState(false);
  const [staffId, setStaffId] = useState(initialStaffId);

  const [date, setDate] = useState(todayNairobiDate());
  const [slots, setSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadFacilities = useCallback(async () => {
    setError(null);
    try {
      const data = await apiFetch<Facility[]>('/facilities', { auth: false });
      setFacilities(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load clinics.');
    } finally {
      setLoadingFacilities(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadFacilities();
    }, 0);
    return () => clearTimeout(id);
  }, [loadFacilities]);

  useEffect(() => {
    if (!facilityId) return;
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      setLoadingStaff(true);
      setError(null);
      apiFetch<FacilityStaffMember[]>(`/facilities/${facilityId}/staff`, { auth: false })
        .then((data) => {
          if (cancelled) return;
          setStaffList(data);
          setStaffId((prev) => (data.some((s) => s.id === prev) ? prev : ''));
        })
        .catch((err) => {
          if (!cancelled) {
            setError(err instanceof ApiError ? err.message : 'Failed to load clinic workers.');
          }
        })
        .finally(() => {
          if (!cancelled) setLoadingStaff(false);
        });
    });
    return () => {
      cancelled = true;
    };
  }, [facilityId]);

  useEffect(() => {
    if (!staffId || !date) return;
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      setLoadingSlots(true);
      setSelectedSlot('');
      setError(null);
      apiFetch<string[]>(`/appointments/slots?staffId=${encodeURIComponent(staffId)}&date=${date}`)
        .then((data) => {
          if (!cancelled) setSlots(data);
        })
        .catch((err) => {
          if (!cancelled) {
            setError(err instanceof ApiError ? err.message : 'Failed to load available slots.');
          }
        })
        .finally(() => {
          if (!cancelled) setLoadingSlots(false);
        });
    });
    return () => {
      cancelled = true;
    };
  }, [staffId, date]);

  async function handleBook() {
    if (!staffId || !selectedSlot) return;
    setSubmitting(true);
    setError(null);
    try {
      await apiFetch('/appointments', {
        method: 'POST',
        body: JSON.stringify({ staffId, startsAt: selectedSlot }),
      });
      showToast('Appointment booked successfully!', 'success');
      router.push('/patient');
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Booking failed. Please pick another slot.';
      setError(msg);
      showToast(msg, 'error');
      setSubmitting(false);
    }
  }

  return (
    <PatientShell
      title="Book Appointment"
      description="Select a clinic, clinician, date, and available East Africa Time slot"
    >
      <div className="mx-auto max-w-2xl space-y-6">
        {error && <ErrorBanner message={error} />}

        <div className="space-y-6 rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-2xs">
          {/* Step 1: Clinic */}
          <div>
            <label htmlFor="book-facility" className="block text-sm font-semibold text-[#172033]">
              1. Choose clinic
            </label>
            {loadingFacilities ? (
              <div className="mt-2">
                <LoadingState label="Loading clinics..." />
              </div>
            ) : (
              <select
                id="book-facility"
                value={facilityId}
                onChange={(e) => {
                  setFacilityId(e.target.value);
                  setStaffId('');
                  setSelectedSlot('');
                }}
                className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
              >
                <option value="">Select a clinic...</option>
                {facilities.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name} ({f.county})
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Step 2: Worker */}
          <div>
            <label htmlFor="book-staff" className="block text-sm font-semibold text-[#172033]">
              2. Choose healthcare worker
            </label>
            {!facilityId ? (
              <p className="mt-1.5 text-sm text-[#687386]">Select a clinic first.</p>
            ) : loadingStaff ? (
              <div className="mt-2">
                <LoadingState label="Loading workers..." />
              </div>
            ) : staffList.length === 0 ? (
              <p className="mt-1.5 text-sm text-[#B45309]">
                No active workers available at this clinic.
              </p>
            ) : (
              <select
                id="book-staff"
                value={staffId}
                onChange={(e) => {
                  setStaffId(e.target.value);
                  setSelectedSlot('');
                }}
                className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
              >
                <option value="">Select a worker...</option>
                {staffList.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.fullName}
                    {s.title ? ` — ${s.title}` : ''}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Step 3: Date */}
          <div>
            <label htmlFor="book-date" className="block text-sm font-semibold text-[#172033]">
              3. Choose date
            </label>
            <input
              id="book-date"
              type="date"
              min={todayNairobiDate()}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              disabled={!staffId}
              className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#172033] disabled:bg-[#F5F7FA] disabled:text-[#687386] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
            />
          </div>

          {/* Step 4: Slots */}
          <div>
            <span className="block text-sm font-semibold text-[#172033]">
              4. Choose time slot (EAT)
            </span>
            {!staffId ? (
              <p className="mt-1.5 text-sm text-[#687386]">
                Select a clinic, worker, and date to see open times.
              </p>
            ) : loadingSlots ? (
              <div className="mt-2">
                <LoadingState label="Checking available slots..." />
              </div>
            ) : slots.length === 0 ? (
              <div className="mt-2">
                <EmptyState
                  title="No open slots on this date"
                  description="Try choosing another day or another healthcare worker."
                />
              </div>
            ) : (
              <div className="mt-2 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {slots.map((iso) => {
                  const isSelected = selectedSlot === iso;
                  return (
                    <button
                      key={iso}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedSlot(iso)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors ${
                        isSelected
                          ? 'border-[#1677E8] bg-[#1677E8] text-white'
                          : 'border-[#E5EAF0] bg-white text-[#172033] hover:border-[#1677E8] hover:bg-[#EAF3FF]'
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />}
                      <span>{formatNairobiTime(iso)}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Confirm */}
          <div className="border-t border-[#E5EAF0] pt-4">
            <button
              type="button"
              disabled={!selectedSlot || submitting}
              onClick={handleBook}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1677E8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#125BB5] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {submitting
                ? 'Booking appointment...'
                : selectedSlot
                  ? `Confirm booking for ${formatNairobiTime(selectedSlot)} EAT`
                  : 'Select a slot to book'}
            </button>
          </div>
        </div>
      </div>
    </PatientShell>
  );
}

export default function BookAppointmentPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading booking form..." />}>
      <BookAppointmentContent />
    </Suspense>
  );
}
