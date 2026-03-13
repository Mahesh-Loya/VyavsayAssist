'use client';

import { ITask, TaskStatus } from '@/types/task';
import { TaskCard } from './TaskCard';
import { Skeleton } from '@/components/ui/skeleton';

interface TaskListProps {
  tasks: ITask[];
  isLoading: boolean;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onEdit: (task: ITask) => void;
  onDelete: (id: string) => void;
  onViewEmail?: (emailId: string) => void;
}

const PRIORITY_ORDER = ['urgent', 'normal', 'low'] as const;

export function TaskList({
  tasks,
  isLoading,
  onStatusChange,
  onEdit,
  onDelete,
  onViewEmail,
}: TaskListProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="py-12 text-center text-slate-500">
        <p className="text-sm font-medium">No tasks found</p>
        <p className="mt-1 text-xs">Create a task or process emails with AI</p>
      </div>
    );
  }

  const grouped = PRIORITY_ORDER.reduce(
    (acc, priority) => {
      acc[priority] = tasks.filter((t) => t.priority === priority);
      return acc;
    },
    {} as Record<string, ITask[]>
  );

  return (
    <div className="space-y-6">
      {PRIORITY_ORDER.map((priority) => {
        const group = grouped[priority];
        if (!group || group.length === 0) return null;
        return (
          <div key={priority}>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
              {priority === 'urgent' ? '🔴' : priority === 'normal' ? '🔵' : '⚪'}{' '}
              {priority.charAt(0).toUpperCase() + priority.slice(1)} ({group.length})
            </h3>
            <div className="space-y-3">
              {group.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onStatusChange={onStatusChange}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onViewEmail={onViewEmail}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
