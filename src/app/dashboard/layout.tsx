import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';

const PAGE_TITLES: Record<string, { title: string; subtitle?: string }> = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Overview of your inbox & tasks' },
  '/dashboard/emails': { title: 'Emails', subtitle: 'Manage your Gmail inbox' },
  '/dashboard/tasks': { title: 'Tasks', subtitle: 'Track your action items' },
  '/dashboard/settings': { title: 'Settings', subtitle: 'Configure your preferences' },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect('/login');
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col pl-60">
        <Header title="VyavsayAssist" />
        <main className="mt-16 flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
