'use client';

import useSWR from 'swr';
import { EmailFilters, EmailsResponse } from '@/types/email';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useEmails(filters: EmailFilters = {}) {
  const params = new URLSearchParams();
  if (filters.page) params.set('page', String(filters.page));
  if (filters.limit) params.set('limit', String(filters.limit));
  if (filters.category) params.set('category', filters.category);
  if (filters.priority) params.set('priority', filters.priority);
  if (filters.processed !== undefined) params.set('processed', String(filters.processed));
  if (filters.search) params.set('search', filters.search);

  const key = `/api/gmail/list?${params.toString()}`;

  const { data, error, isLoading, mutate } = useSWR<EmailsResponse>(key, fetcher, {
    revalidateOnFocus: false,
  });

  return {
    emails: data?.emails ?? [],
    pagination: data?.pagination,
    isLoading,
    isError: !!error,
    mutate,
  };
}
