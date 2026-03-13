'use client';

import { IEmail } from '@/types/email';
import { CategoryBadge } from '@/components/shared/CategoryBadge';
import { PriorityBadge } from '@/components/shared/PriorityBadge';
import { formatRelativeTime, truncateText } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { CheckCircle } from 'lucide-react';

interface EmailCardProps {
  email: IEmail;
  onClick: (id: string) => void;
  selected?: boolean;
}

export function EmailCard({ email, onClick, selected }: EmailCardProps) {
  const senderName = email.from.split('<')[0].trim() || email.from;

  return (
    <button
      onClick={() => onClick(email._id)}
      className={cn(
        'w-full border-l-4 p-4 text-left transition-colors hover:bg-slate-50',
        selected
          ? 'border-l-blue-500 bg-blue-50/50'
          : email.isRead
            ? 'border-l-transparent'
            : 'border-l-blue-400',
        'border-b border-slate-100'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn(
            'truncate text-sm',
            email.isRead ? 'font-normal text-slate-700' : 'font-semibold text-slate-900'
          )}
        >
          {senderName}
        </span>
        <span className="shrink-0 text-xs text-slate-400">
          {formatRelativeTime(email.createdAt)}
        </span>
      </div>

      <p
        className={cn(
          'mt-0.5 truncate text-sm',
          email.isRead ? 'text-slate-600' : 'font-medium text-slate-800'
        )}
      >
        {email.subject}
      </p>

      <p className="mt-1 line-clamp-2 text-xs text-slate-400">
        {truncateText(email.body, 150)}
      </p>

      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        {email.category && <CategoryBadge category={email.category} size="sm" />}
        {email.priority && <PriorityBadge priority={email.priority} size="sm" />}
        {email.processed && (
          <span className="flex items-center gap-1 rounded-full bg-green-100 px-1.5 py-0 text-[10px] font-medium text-green-700">
            <CheckCircle className="h-3 w-3" /> AI
          </span>
        )}
      </div>
    </button>
  );
}
