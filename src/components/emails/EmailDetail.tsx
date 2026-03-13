'use client';

import { useState, useEffect } from 'react';
import useSWR from 'swr';
import DOMPurify from 'dompurify';
import { IEmail } from '@/types/email';
import { IReply } from '@/types/reply';
import { CategoryBadge } from '@/components/shared/CategoryBadge';
import { PriorityBadge } from '@/components/shared/PriorityBadge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ReplyGenerator } from '@/components/reply/ReplyGenerator';
import { toast } from '@/components/ui/toast';
import { formatDate } from '@/lib/utils';
import { Bot, Loader2, CheckCircle, ListTodo } from 'lucide-react';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

interface EmailDetailProps {
  emailId: string;
}

interface EmailData {
  emails: IEmail[];
}

interface ReplyData {
  reply: IReply;
}

export function EmailDetail({ emailId }: EmailDetailProps) {
  const { data: emailsData, isLoading: emailLoading, mutate: mutateEmail } = useSWR<EmailData>(
    `/api/gmail/list?limit=1&search=${emailId}`,
    fetcher
  );

  const [email, setEmail] = useState<IEmail | null>(null);
  const [reply, setReply] = useState<IReply | null>(null);
  const [processing, setProcessing] = useState(false);
  const [sanitizedHtml, setSanitizedHtml] = useState('');

  useEffect(() => {
    const fetchEmail = async () => {
      const res = await fetch(`/api/gmail/list?limit=100`);
      const data = await res.json();
      const found = data.emails?.find((e: IEmail) => e._id === emailId);
      if (found) setEmail(found);
    };
    fetchEmail();
  }, [emailId]);

  useEffect(() => {
    if (email?.bodyHtml && typeof window !== 'undefined') {
      setSanitizedHtml(DOMPurify.sanitize(email.bodyHtml));
    }
  }, [email?.bodyHtml]);

  useEffect(() => {
    if (email?.processed && email._id) {
      fetch(`/api/gmail/list?limit=100`)
        .then((r) => r.json())
        .then((data) => {
          const found = data.emails?.find((e: IEmail) => e._id === emailId);
          if (found) setEmail(found);
        });

      fetch(`/api/reply/${emailId}`)
        .then((r) => r.json())
        .then((data: ReplyData) => {
          if (data.reply) setReply(data.reply);
        })
        .catch(() => null);
    }
  }, [email?.processed, emailId]);

  const handleProcess = async () => {
    if (!email) return;
    setProcessing(true);
    try {
      const res = await fetch('/api/ai/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailId: email._id }),
      });
      const data = await res.json();
      if (res.ok) {
        setEmail((prev) =>
          prev
            ? {
                ...prev,
                processed: true,
                summary: data.email.summary,
                category: data.email.category,
                priority: data.email.priority,
              }
            : prev
        );
        if (data.replies) {
          setReply({
            _id: data.replyId,
            userId: '',
            emailId: email._id,
            suggestedReplies: data.replies,
            sentViaSystem: false,
            createdAt: new Date(),
            updatedAt: new Date(),
          });
        }
        toast({ title: 'AI processing complete', variant: 'success' });
        mutateEmail();
      } else {
        toast({ title: 'Processing failed', description: data.error, variant: 'destructive' });
      }
    } catch {
      toast({ title: 'Processing failed', variant: 'destructive' });
    } finally {
      setProcessing(false);
    }
  };

  const handleSendReply = async (text: string, tone: string) => {
    const res = await fetch('/api/gmail/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ emailId: email?._id, replyText: text, tone }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? 'Failed to send');
    toast({ title: 'Reply sent!', variant: 'success' });
  };

  if (!email) {
    return (
      <div className="space-y-4 p-6">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-6 lg:flex-row">
      {/* Left Panel */}
      <div className="flex-[3] space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{email.subject}</CardTitle>
            <div className="space-y-1 text-sm text-slate-500">
              <p>
                <span className="font-medium text-slate-700">From:</span> {email.from}
              </p>
              <p>
                <span className="font-medium text-slate-700">To:</span> {email.to}
              </p>
              <p>
                <span className="font-medium text-slate-700">Date:</span>{' '}
                {formatDate(email.createdAt)}
              </p>
            </div>
          </CardHeader>
          <CardContent>
            {email.bodyHtml && sanitizedHtml ? (
              <div
                className="prose prose-sm max-w-none text-slate-700"
                dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
              />
            ) : (
              <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700">
                {email.body}
              </pre>
            )}
          </CardContent>
        </Card>

        {!email.processed && (
          <Button onClick={handleProcess} disabled={processing} className="gap-2">
            {processing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Bot className="h-4 w-4" />
            )}
            {processing ? 'Processing with AI...' : 'Process with AI'}
          </Button>
        )}
      </div>

      {/* Right Panel */}
      <div className="flex-[2] space-y-4">
        {email.processed ? (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  AI Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {email.summary && (
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Summary
                    </p>
                    <p className="text-sm text-slate-700">{email.summary}</p>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {email.category && <CategoryBadge category={email.category} />}
                  {email.priority && <PriorityBadge priority={email.priority} />}
                </div>
              </CardContent>
            </Card>

            {reply && (
              <ReplyGenerator
                emailId={email._id}
                suggestedReplies={reply.suggestedReplies}
                onSend={handleSendReply}
              />
            )}
          </>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <Bot className="mb-3 h-12 w-12 text-slate-300" />
              <p className="text-sm font-medium text-slate-600">Not yet processed</p>
              <p className="mt-1 text-xs text-slate-400">
                Click &quot;Process with AI&quot; to get insights
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
