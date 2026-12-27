'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/AppShell';
import { ErrorBanner } from '@/components/StateViews';
import { ApiError } from '@/lib/api';
import { roleHomePath, useAuth } from '@/lib/auth';

const PHONE_REGEX = /^\+254[17]\d{8}$/;

export default function RegisterPage() {
  const { user, loading, register } = useAuth();
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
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

    const trimmedPhone = phone.trim();
    if (!PHONE_REGEX.test(trimmedPhone)) {
      setError('Phone number must be +2547XXXXXXXX or +2541XXXXXXXX.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        fullName: fullName.trim(),
        phone: trimmedPhone,
        email: email.trim() || undefined,
        password,
      });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AppShell
      title="Patient Registration"
      publicTopBar
      navItems={[
        { href: '/', label: 'Home' },
        { href: '/facilities', label: 'Find Clinics' },
      ]}
    >
      <div className="mx-auto max-w-md py-6">
        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-2xs sm:p-8">
          <h1 className="text-2xl font-semibold text-[#172033]">Create patient account</h1>
          <p className="mt-1 text-sm text-[#687386]">
            Book appointments and view your live clinic queue status.
          </p>

          {error && (
            <div className="mt-4">
              <ErrorBanner message={error} />
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-5">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#687386]">
                Personal Details
              </p>
              <div>
                <label htmlFor="reg-name" className="block text-xs font-medium text-[#687386]">
                  Full name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Amina Wanjiku"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
                />
              </div>
            </div>

            <div className="space-y-4 border-t border-[#E5EAF0] pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#687386]">
                Contact &amp; Security
              </p>
              <div>
                <label htmlFor="reg-phone" className="block text-xs font-medium text-[#687386]">
                  Phone number
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+254712345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
                />
                <p className="mt-1 text-xs text-[#687386]">Format: +2547XXXXXXXX or +2541XXXXXXXX</p>
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-xs font-medium text-[#687386]">
                  Email <span className="font-normal">(optional)</span>
                </label>
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  placeholder="amina@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
                />
              </div>

              <div>
                <label htmlFor="reg-password" className="block text-xs font-medium text-[#687386]">
                  Password
                </label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  minLength={8}
                  maxLength={128}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
                />
                <p className="mt-1 text-xs text-[#687386]">At least 8 characters</p>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#1677E8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#125BB5] disabled:opacity-60"
            >
              {submitting ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-[#687386]">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-[#1677E8] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </AppShell>
  );
}
