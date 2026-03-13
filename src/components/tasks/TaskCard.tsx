'use client';

import { useState } from 'react';
import { ITask, TaskStatus } from '@/types/task';
import { CategoryBadge } from '@/components/shared/CategoryBadge';
import { PriorityBadge } from '@/components/shared/PriorityBadge';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { Check, Pencil, Trash2, ExternalLink, MoreHorizontal } from 'lucide-react';

interface TaskCardProps {
  task: ITask;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onEdit: (task: ITask) => void;
  onDelete: (id: string) => void;
  onViewEmail?: (emailId: string) => void;
}

export function TaskCard({ task, onStatusChange, onEdit, onDelete, onViewEmail }: TaskCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isDone = task.status === 'done';

  const toggleStatus = () => {
    onStatusChange(task._id, isDone ? 'pending' : 'done');
  };

  const priorityBorderMap: Record<string, string> = {
    urgent: 'border-l-red-500',
    normal: 'border-l-blue-400',
    low: 'border-l-gray-300',
  };

  return (
    <div
      className={cn(
        'relative rounded-xl border border-slate-200 bg-white p-4 shadow-sm border-l-4',
        priorityBorderMap[task.priority] ?? 'border-l-slate-300'
      )}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={toggleStatus}
          className={cn(
            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
            isDone
              ? 'border-green-500 bg-green-500 text-white'
              : 'border-slate-300 hover:border-blue-400'
          )}
        >
          {isDone && <Check className="h-3 w-3" />}
        </button>

        <div className="flex-1 min-w-0">
          <p
            className={cn(
              'text-sm font-medium text-slate-900',
              isDone && 'line-through text-slate-400'
            )}
          >
            {task.title}
          </p>
          {task.description && (
            <p className="mt-1 line-clamp-2 text-xs text-slate-500">{task.description}</p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <CategoryBadge category={task.category} size="sm" />
            <PriorityBadge priority={task.priority} size="sm" />
            {task.dueDate && (
              <span className="text-[10px] text-slate-400">
                Due {formatDate(task.dueDate)}
              </span>
            )}
            <span
              className={cn(
                'rounded-full px-2 py-0 text-[10px] font-medium',
                task.status === 'pending'
                  ? 'bg-yellow-100 text-yellow-700'
                  : task.status === 'in_progress'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-green-100 text-green-700'
              )}
            >
              {task.status === 'in_progress' ? 'In Progress' : task.status === 'done' ? 'Done' : 'Pending'}
            </span>
          </div>
        </div>

        {/* Menu */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
          {menuOpen && (
            <div
              className="absolute right-0 z-10 mt-1 w-40 rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
              onMouseLeave={() => setMenuOpen(false)}
            >
              <button
                className="flex w-full items-center gap-2 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                onClick={() => { onEdit(task); setMenuOpen(false); }}
              >
                <Pencil className="h-3.5 w-3.5" /> Edit
              </button>
              {task.emailId && onViewEmail && (
                <button
                  className="flex w-full items-center gap-2 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                  onClick={() => { onViewEmail(task.emailId!); setMenuOpen(false); }}
                >
                  <ExternalLink className="h-3.5 w-3.5" /> View Email
                </button>
              )}
              <button
                className="flex w-full items-center gap-2 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
                onClick={() => { onDelete(task._id); setMenuOpen(false); }}
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
