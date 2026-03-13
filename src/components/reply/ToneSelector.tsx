'use client';

import { ReplyTone } from '@/types/reply';
import { cn } from '@/lib/utils';

interface ToneSelectorProps {
  selected: ReplyTone;
  onChange: (tone: ReplyTone) => void;
}

const TONES: { value: ReplyTone; label: string; emoji: string }[] = [
  { value: 'professional', label: 'Professional', emoji: '👔' },
  { value: 'friendly', label: 'Friendly', emoji: '😊' },
  { value: 'brief', label: 'Brief', emoji: '⚡' },
];

export function ToneSelector({ selected, onChange }: ToneSelectorProps) {
  return (
    <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1 gap-1">
      {TONES.map((tone) => (
        <button
          key={tone.value}
          onClick={() => onChange(tone.value)}
          className={cn(
            'flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-all',
            selected === tone.value
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-white hover:text-slate-900'
          )}
        >
          {tone.emoji} {tone.label}
        </button>
      ))}
    </div>
  );
}
