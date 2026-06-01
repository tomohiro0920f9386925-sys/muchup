'use client';

import { AccessGate } from '@/components/shared/access-gate';
import { AuthGuard } from '@/components/shared/auth-guard';
import { AppShell } from '@/components/shared/app-shell';
import { HomeView } from '@/components/home/home-view';

export default function Page() {
  return (
    <AccessGate>
      <AuthGuard>
        <AppShell />
      </AuthGuard>
    </AccessGate>
  );
}
