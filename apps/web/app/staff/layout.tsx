'use client';

import { AppShell } from '@/components/AppShell';
import { RoleGuard } from '@/components/RoleGuard';
import { STAFF_NAV } from '@/lib/nav';

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return <RoleGuard allowed={['STAFF']}>{children}</RoleGuard>;
}

export function StaffShell({
  title,
  description,
  userDisplayName,
  liveConnected,
  showFullscreen,
  children,
}: {
  title: string;
  description?: string;
  userDisplayName?: string;
  liveConnected?: boolean;
  showFullscreen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <AppShell
      title={title}
      description={description}
      navItems={STAFF_NAV}
      userDisplayName={userDisplayName}
      liveConnected={liveConnected}
      showFullscreen={showFullscreen}
    >
      {children}
    </AppShell>
  );
}
