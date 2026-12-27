'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { roleHomePath, useAuth } from '@/lib/auth';
import type { Role } from '@/lib/types';
import { LoadingState } from './StateViews';

export function RoleGuard({
  allowed,
  children,
}: {
  allowed: Role[];
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace('/login');
      return;
    }
    if (!allowed.includes(user.role)) {
      router.replace(roleHomePath(user.role));
    }
  }, [loading, user, allowed, router]);

  if (loading || !user || !allowed.includes(user.role)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <LoadingState label="Checking your session..." />
      </div>
    );
  }

  return <>{children}</>;
}
