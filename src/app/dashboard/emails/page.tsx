import { EmailList } from '@/components/emails/EmailList';

export default function EmailsPage() {
  return (
    <div className="h-[calc(100vh-8rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <EmailList />
    </div>
  );
}
