'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Pencil, Eye } from 'lucide-react';

interface ReplyPreviewProps {
  reply: string;
  editable?: boolean;
  onChange?: (text: string) => void;
}

export function ReplyPreview({ reply, editable = false, onChange }: ReplyPreviewProps) {
  const [editing, setEditing] = useState(false);

  return (
    <div className="relative rounded-lg border border-slate-200 bg-slate-50 p-4">
      <button
        onClick={() => setEditing((e) => !e)}
        className="absolute right-3 top-3 rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-600"
        title={editing ? 'Preview' : 'Edit'}
      >
        {editing ? <Eye className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
      </button>

      {editing && editable ? (
        <Textarea
          value={reply}
          onChange={(e) => onChange?.(e.target.value)}
          rows={8}
          className="border-0 bg-transparent p-0 shadow-none focus-visible:ring-0 resize-none"
        />
      ) : (
        <p className="whitespace-pre-wrap pr-8 text-sm text-slate-700">{reply}</p>
      )}

      <p className="mt-3 text-right text-xs text-slate-400">{reply.length} characters</p>
    </div>
  );
}
