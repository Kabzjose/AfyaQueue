'use client';

import { AppShell } from '@/components/AppShell';
import { RoleGuard } from '@/components/RoleGuard';
import { ADMIN_NAV } from '@/lib/nav';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <RoleGuard allowed={['ADMIN']}>{children}</RoleGuard>;
}

export function AdminShell({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <AppShell title={title} description={description} navItems={ADMIN_NAV}>
      {children}
    </AppShell>
  );
}
