'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/AppShell';
import { ErrorBanner } from '@/components/StateViews';
import { ApiError } from '@/lib/api';
import { roleHomePath, useAuth } from '@/lib/auth';

export default function LoginPage() {
  const { user, loading, login } = useAuth();
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && user) {
      router.replace(roleHomePath(user.role));
    }
  }, [loading, user, router]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(phone.trim(), password);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AppShell
      title="Sign in"
      publicTopBar
      navItems={[
        { href: '/', label: 'Home' },
        { href: '/facilities', label: 'Find Clinics' },
      ]}
    >
      <div className="mx-auto max-w-md py-6">
        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-2xs sm:p-8">
          <h1 className="text-2xl font-semibold text-[#172033]">Sign in to AfyaQueue</h1>
          <p className="mt-1 text-sm text-[#687386]">
            Use your Kenyan phone number and password.
          </p>

          {error && (
            <div className="mt-4">
              <ErrorBanner message={error} />
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="login-phone" className="block text-xs font-medium text-[#687386]">
                Phone number
              </label>
              <input
                id="login-phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+254712345678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#172033] placeholder:text-[#687386]/60 focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
              />
              <p className="mt-1 text-xs text-[#687386]">Format: +2547XXXXXXXX or +2541XXXXXXXX</p>
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-medium text-[#687386]">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#1677E8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#125BB5] disabled:opacity-60"
            >
              {submitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-[#687386]">
            New patient?{' '}
            <Link href="/register" className="font-semibold text-[#1677E8] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </AppShell>
  );
}
