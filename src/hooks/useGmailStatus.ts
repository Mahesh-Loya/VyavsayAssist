'use client';

import useSWR from 'swr';

interface GmailStatus {
  connected: boolean;
  email?: string;
  tokenExpiry?: string;
}

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useGmailStatus() {
  const { data, error, isLoading, mutate } = useSWR<GmailStatus>(
    '/api/gmail/status',
    fetcher,
    { revalidateOnFocus: false }
  );

  return {
    connected: data?.connected ?? false,
    email: data?.email,
    tokenExpiry: data?.tokenExpiry,
    isLoading,
    isError: !!error,
    mutate,
  };
}
