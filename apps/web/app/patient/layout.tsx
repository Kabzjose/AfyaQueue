'use client';

import { AppShell } from '@/components/AppShell';
import { RoleGuard } from '@/components/RoleGuard';

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard allowed={['PATIENT']}>
      <AppShell
        title="Patient Portal"
        navItems={[
          { href: '/patient', label: 'My Queue & Visits' },
          { href: '/patient/book', label: 'Book Appointment' },
          { href: '/facilities', label: 'Find Clinics' },
        ]}
      >
        {children}
      </AppShell>
    </RoleGuard>
  );
}
