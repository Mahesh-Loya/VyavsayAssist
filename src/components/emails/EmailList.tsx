'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Inbox } from 'lucide-react';
import { useEmails } from '@/hooks/useEmails';
import { EmailCard } from './EmailCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { EmailCategory, EmailPriority } from '@/types/email';
import { cn } from '@/lib/utils';

const CATEGORY_FILTERS: { label: string; value: EmailCategory | '' }[] = [
  { label: 'All', value: '' },
  { label: '💰 Pricing', value: 'pricing' },
  { label: '📅 Meeting', value: 'meeting' },
  { label: '🎧 Support', value: 'support' },
  { label: '📊 Project', value: 'project_update' },
];

interface EmailListProps {
  selectedId?: string;
  onSelect?: (id: string) => void;
}

export function EmailList({ selectedId, onSelect }: EmailListProps) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [category, setCategory] = useState<EmailCategory | ''>('');
  const [priority, setPriority] = useState<EmailPriority | ''>('');
  const [processed, setProcessed] = useState<boolean | undefined>(undefined);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const { emails, pagination, isLoading } = useEmails({
    search: debouncedSearch || undefined,
    category: category || undefined,
    priority: priority || undefined,
    processed,
    page,
    limit: 20,
  });

  const handleSelect = useCallback(
    (id: string) => {
      if (onSelect) onSelect(id);
      else router.push(`/dashboard/emails/${id}`);
    },
    [onSelect, router]
  );

  return (
    <div className="flex h-full flex-col">
      {/* Search */}
      <div className="border-b border-slate-200 p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search emails..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-1.5 overflow-x-auto border-b border-slate-200 p-3">
        <button
          onClick={() => setProcessed(undefined)}
          className={cn(
            'shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors',
            processed === undefined
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          )}
        >
          All
        </button>
        <button
          onClick={() => setProcessed(false)}
          className={cn(
            'shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors',
            processed === false
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          )}
        >
          Unprocessed
        </button>
        <button
          onClick={() => setPriority(priority === 'urgent' ? '' : 'urgent')}
          className={cn(
            'shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors',
            priority === 'urgent'
              ? 'bg-red-500 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          )}
        >
          🔴 Urgent
        </button>
        {CATEGORY_FILTERS.slice(1).map((f) => (
          <button
            key={f.value}
            onClick={() => setCategory(category === f.value ? '' : (f.value as EmailCategory))}
            className={cn(
              'shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors',
              category === f.value
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Email List */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="space-y-1 p-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="rounded-lg border border-slate-100 p-4">
                <Skeleton className="mb-2 h-4 w-1/2" />
                <Skeleton className="mb-2 h-3 w-3/4" />
                <Skeleton className="h-3 w-full" />
              </div>
            ))}
          </div>
        ) : emails.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <Inbox className="mb-3 h-12 w-12 text-slate-300" />
            <p className="text-sm font-medium text-slate-600">No emails found</p>
            <p className="mt-1 text-xs text-slate-400">
              Try adjusting filters or sync your Gmail
            </p>
          </div>
        ) : (
          emails.map((email) => (
            <EmailCard
              key={email._id}
              email={email}
              onClick={handleSelect}
              selected={selectedId === email._id}
            />
          ))
        )}

        {/* Load More */}
        {pagination && pagination.page < pagination.pages && (
          <div className="p-3">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setPage((p) => p + 1)}
            >
              Load more
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
