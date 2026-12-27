'use client';

import Link from 'next/link';
import { CalendarCheck, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { roleHomePath, useAuth } from '@/lib/auth';

export default function HomePage() {
  const { user } = useAuth();

  return (
    <AppShell
      title="Clinic Queue & Appointments"
      navItems={[
        { href: '/', label: 'Home' },
        { href: '/facilities', label: 'Find Clinics' },
        ...(user ? [{ href: roleHomePath(user.role), label: 'Dashboard' }] : []),
      ]}
    >
      <div className="mx-auto max-w-4xl space-y-8 py-4 sm:py-8">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Kenya Clinic Queue &amp; Booking
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Book your clinic visit and track your queue position live.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Find public and community clinics by county, choose a healthcare worker, book an
            available time slot, and see how many people are ahead of you without refreshing.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/facilities"
              className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Find a clinic
            </Link>
            {user ? (
              <Link
                href={roleHomePath(user.role)}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                Go to my dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Create patient account
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-teal-800 hover:bg-teal-50"
                >
                  Sign in
                </Link>
              </>
            )}
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <MapPin className="h-5 w-5 text-teal-700" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-slate-900">Search by county</h2>
            <p className="mt-1 text-sm text-slate-600">
              Browse registered clinics across Kenya and view the healthcare workers on duty.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <CalendarCheck className="h-5 w-5 text-teal-700" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-slate-900">Book a slot</h2>
            <p className="mt-1 text-sm text-slate-600">
              Pick a date and available East Africa Time (EAT) slot that fits your schedule.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <Clock className="h-5 w-5 text-teal-700" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-slate-900">Live queue updates</h2>
            <p className="mt-1 text-sm text-slate-600">
              Once checked in, your ticket number and people ahead update automatically.
            </p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
