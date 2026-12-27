'use client';

import { AppShell } from '@/components/AppShell';
import { RoleGuard } from '@/components/RoleGuard';

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard allowed={['STAFF']}>
      <AppShell
        title="Staff Desk"
        navItems={[
          { href: '/staff', label: "Today's Queue" },
          { href: '/staff/hours', label: 'My Hours' },
        ]}
      >
        {children}
      </AppShell>
    </RoleGuard>
  );
}
