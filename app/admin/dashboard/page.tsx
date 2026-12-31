import type { Metadata } from 'next';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';
import { getAdminDashboardData } from '@/lib/queries';
import { requireAdminSession } from '@/lib/supabase/auth';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const admin = await requireAdminSession();
  const data = await getAdminDashboardData();

  return <AdminDashboardClient adminEmail={admin.email} initialData={data} />;
}
