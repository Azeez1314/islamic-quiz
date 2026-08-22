import { Suspense } from 'react';
import DashboardShell from './dashboard-shell';
import Loading from './loading';

// These pages are auth-gated and read the current user on the client, so there is
// nothing meaningful to prerender at build time.
export const dynamic = 'force-dynamic';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<Loading />}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
