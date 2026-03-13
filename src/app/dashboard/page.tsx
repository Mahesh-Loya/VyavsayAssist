import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Email from '@/models/Email';
import Task from '@/models/Task';
import User from '@/models/User';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { Mail, CheckSquare, AlertTriangle, Brain } from 'lucide-react';

export default async function DashboardPage() {
  const session = await auth();

  let totalEmails = 0;
  let unprocessed = 0;
  let pendingTasks = 0;
  let urgentItems = 0;

  try {
    await connectDB();
    const user = await User.findOne({ email: session?.user?.email });
    if (user) {
      [totalEmails, unprocessed, pendingTasks, urgentItems] = await Promise.all([
        Email.countDocuments({ userId: user._id }),
        Email.countDocuments({ userId: user._id, processed: false }),
        Task.countDocuments({ userId: user._id, status: 'pending' }),
        Task.countDocuments({ userId: user._id, priority: 'urgent', status: { $ne: 'done' } }),
      ]);
    }
  } catch {
    // DB not connected in dev without env vars
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Welcome back, {session?.user?.name?.split(' ')[0]} 👋
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Here&apos;s what&apos;s happening with your inbox today.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Emails"
          value={totalEmails}
          subtitle="In your synced inbox"
          icon={<Mail className="h-5 w-5" />}
          color="blue"
        />
        <StatsCard
          title="Unprocessed"
          value={unprocessed}
          subtitle="Awaiting AI analysis"
          icon={<Brain className="h-5 w-5" />}
          color="purple"
        />
        <StatsCard
          title="Pending Tasks"
          value={pendingTasks}
          subtitle="Action items remaining"
          icon={<CheckSquare className="h-5 w-5" />}
          color="green"
        />
        <StatsCard
          title="Urgent Items"
          value={urgentItems}
          subtitle="Needs immediate attention"
          icon={<AlertTriangle className="h-5 w-5" />}
          color="red"
        />
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-700">
        <strong>💡 Tip:</strong> Click &ldquo;Sync&rdquo; in the top bar to fetch your latest Gmail
        emails, then open an email and click &ldquo;Process with AI&rdquo; to get summaries, tasks,
        and reply suggestions.
      </div>
    </div>
  );
}
