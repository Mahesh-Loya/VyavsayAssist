import { EmailDetail } from '@/components/emails/EmailDetail';

interface EmailDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function EmailDetailPage({ params }: EmailDetailPageProps) {
  const { id } = await params;
  return (
    <div className="h-[calc(100vh-8rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <EmailDetail emailId={id} />
    </div>
  );
}
