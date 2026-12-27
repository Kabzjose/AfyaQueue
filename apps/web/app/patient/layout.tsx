'use client';

import { AppShell } from '@/components/AppShell';
import { RoleGuard } from '@/components/RoleGuard';
import { PATIENT_NAV } from '@/lib/nav';

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return <RoleGuard allowed={['PATIENT']}>{children}</RoleGuard>;
}

export function PatientShell({
  title,
  description,
  liveConnected,
  children,
}: {
  title: string;
  description?: string;
  liveConnected?: boolean;
  children: React.ReactNode;
}) {
  return (
    <AppShell
      title={title}
      description={description}
      navItems={PATIENT_NAV}
      liveConnected={liveConnected}
    >
      {children}
    </AppShell>
  );
}
