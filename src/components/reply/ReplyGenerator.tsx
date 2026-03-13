'use client';

import { useState } from 'react';
import { IReply, ReplyTone } from '@/types/reply';
import { ToneSelector } from './ToneSelector';
import { ReplyPreview } from './ReplyPreview';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/components/ui/toast';
import { Copy, Send, RefreshCw, Loader2, MessageSquare } from 'lucide-react';

interface ReplyGeneratorProps {
  emailId: string;
  suggestedReplies: IReply['suggestedReplies'];
  onSend: (text: string, tone: ReplyTone) => Promise<void>;
}

export function ReplyGenerator({ emailId, suggestedReplies, onSend }: ReplyGeneratorProps) {
  const [tone, setTone] = useState<ReplyTone>('professional');
  const [replies, setReplies] = useState(suggestedReplies);
  const [editedReply, setEditedReply] = useState<string | null>(null);
  const [regenerating, setRegenerating] = useState(false);
  const [sending, setSending] = useState(false);
  const [confirmSend, setConfirmSend] = useState(false);

  const currentReply = editedReply ?? replies[tone];

  const handleToneChange = (newTone: ReplyTone) => {
    setTone(newTone);
    setEditedReply(null);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(currentReply);
    toast({ title: 'Copied to clipboard!', variant: 'success' });
  };

  const handleRegenerate = async () => {
    setRegenerating(true);
    try {
      const res = await fetch('/api/ai/regenerate-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailId, tone }),
      });
      const data = await res.json();
      if (res.ok) {
        setReplies((prev) => ({ ...prev, [tone]: data.reply }));
        setEditedReply(null);
        toast({ title: 'Reply regenerated', variant: 'success' });
      } else {
        toast({ title: 'Failed to regenerate', description: data.error, variant: 'destructive' });
      }
    } catch {
      toast({ title: 'Failed to regenerate', variant: 'destructive' });
    } finally {
      setRegenerating(false);
    }
  };

  const handleSend = async () => {
    if (!confirmSend) {
      setConfirmSend(true);
      return;
    }
    setSending(true);
    setConfirmSend(false);
    try {
      await onSend(currentReply, tone);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to send';
      toast({ title: 'Send failed', description: message, variant: 'destructive' });
    } finally {
      setSending(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <MessageSquare className="h-4 w-4 text-blue-600" />
          Reply Suggestions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <ToneSelector selected={tone} onChange={handleToneChange} />

        <ReplyPreview
          reply={currentReply}
          editable
          onChange={(text) => setEditedReply(text)}
        />

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy} className="gap-1.5">
            <Copy className="h-3.5 w-3.5" /> Copy
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleRegenerate}
            disabled={regenerating}
            className="gap-1.5"
          >
            {regenerating ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5" />
            )}
            Regenerate
          </Button>

          <Button
            size="sm"
            onClick={handleSend}
            disabled={sending}
            className={`gap-1.5 ${confirmSend ? 'bg-orange-500 hover:bg-orange-600' : ''}`}
          >
            {sending ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Send className="h-3.5 w-3.5" />
            )}
            {confirmSend ? 'Confirm Send' : 'Send via Gmail'}
          </Button>

          {confirmSend && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirmSend(false)}
            >
              Cancel
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
