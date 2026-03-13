'use client';

import useSWR from 'swr';
import { TaskFilterState, TasksResponse, TaskStats } from '@/types/task';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useTasks(filters: TaskFilterState = {}) {
  const params = new URLSearchParams();
  if (filters.page) params.set('page', String(filters.page));
  if (filters.limit) params.set('limit', String(filters.limit));
  if (filters.status) params.set('status', filters.status);
  if (filters.priority) params.set('priority', filters.priority);
  if (filters.category) params.set('category', filters.category);

  const key = `/api/tasks?${params.toString()}`;

  const { data, error, isLoading, mutate } = useSWR<TasksResponse>(key, fetcher, {
    revalidateOnFocus: false,
  });

  return {
    tasks: data?.tasks ?? [],
    pagination: data?.pagination,
    isLoading,
    isError: !!error,
    mutate,
  };
}

export function useTaskStats() {
  const { data, error, isLoading, mutate } = useSWR<TaskStats>('/api/tasks/stats', fetcher, {
    revalidateOnFocus: false,
  });

  return {
    stats: data,
    isLoading,
    isError: !!error,
    mutate,
  };
}
