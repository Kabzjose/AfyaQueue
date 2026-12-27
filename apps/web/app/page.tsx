'use client';

import Link from 'next/link';
import { CalendarCheck, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { roleHomePath, useAuth } from '@/lib/auth';

export default function HomePage() {
  const { user } = useAuth();

  return (
    <AppShell
      title="AfyaQueue"
      publicTopBar
      navItems={[
        { href: '/', label: 'Home' },
        { href: '/facilities', label: 'Find Clinics' },
        ...(user ? [{ href: roleHomePath(user.role), label: 'Dashboard' }] : []),
      ]}
    >
      <div className="mx-auto max-w-4xl space-y-8 py-4 sm:py-8">
        <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-2xs sm:p-10">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF3FF] px-3 py-1 text-xs font-semibold text-[#1677E8]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Kenya Hospital Queue &amp; Appointment System
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#172033] sm:text-4xl">
            Book your clinic visit and track your queue position live.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#687386]">
            Find registered clinics by county, choose a healthcare worker, book an available East
            Africa Time slot, and monitor how many patients are ahead of you in real time.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/facilities"
              className="inline-flex items-center justify-center rounded-xl bg-[#1677E8] px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#125BB5]"
            >
              Find a clinic
            </Link>
            {user ? (
              <Link
                href={roleHomePath(user.role)}
                className="inline-flex items-center justify-center rounded-xl border border-[#E5EAF0] bg-white px-5 py-3 text-sm font-semibold text-[#172033] hover:bg-[#F5F7FA]"
              >
                Go to my dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center rounded-xl border border-[#E5EAF0] bg-white px-5 py-3 text-sm font-semibold text-[#172033] hover:bg-[#F5F7FA]"
                >
                  Create patient account
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-[#1677E8] hover:bg-[#EAF3FF]"
                >
                  Sign in
                </Link>
              </>
            )}
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF3FF] text-[#1677E8]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-base font-semibold text-[#172033]">Search by county</h2>
            <p className="mt-1 text-sm text-[#687386]">
              Browse clinics across Kenya and view the healthcare workers available on duty.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#14B8A6]/10 text-[#14B8A6]">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-base font-semibold text-[#172033]">Book a slot</h2>
            <p className="mt-1 text-sm text-[#687386]">
              Pick a date and available East Africa Time (EAT) slot that fits your schedule.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#10B981]/10 text-[#10B981]">
              <Clock className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-base font-semibold text-[#172033]">Live queue updates</h2>
            <p className="mt-1 text-sm text-[#687386]">
              Once checked in, your ticket number and people ahead update automatically.
            </p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
