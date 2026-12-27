'use client';

import { AppShell } from '@/components/AppShell';
import { RoleGuard } from '@/components/RoleGuard';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard allowed={['ADMIN']}>
      <AppShell
        title="Admin Console"
        navItems={[
          { href: '/admin', label: 'Clinics' },
          { href: '/admin/staff', label: 'Workers & Hours' },
        ]}
      >
        {children}
      </AppShell>
    </RoleGuard>
  );
}
