'use client';

import { TaskFilterState, TaskStatus, TaskPriority, TaskCategory } from '@/types/task';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TaskFiltersProps {
  filters: TaskFilterState;
  onChange: (filters: TaskFilterState) => void;
}

const STATUS_TABS: { label: string; value: TaskStatus | '' }[] = [
  { label: 'All', value: '' },
  { label: 'Pending', value: 'pending' },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'Done', value: 'done' },
];

const PRIORITIES: { label: string; value: TaskPriority | '' }[] = [
  { label: 'All Priority', value: '' },
  { label: '🔴 Urgent', value: 'urgent' },
  { label: '🔵 Normal', value: 'normal' },
  { label: '⚪ Low', value: 'low' },
];

const CATEGORIES: { label: string; value: TaskCategory | '' }[] = [
  { label: 'All Categories', value: '' },
  { label: '💰 Pricing', value: 'pricing' },
  { label: '📅 Meeting', value: 'meeting' },
  { label: '🎧 Support', value: 'support' },
  { label: '📊 Project Update', value: 'project_update' },
  { label: '📧 General', value: 'general' },
];

export function TaskFilters({ filters, onChange }: TaskFiltersProps) {
  const hasActiveFilters = !!(filters.status || filters.priority || filters.category);

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Status Tabs */}
      <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => onChange({ ...filters, status: tab.value as TaskStatus | '' })}
            className={cn(
              'rounded-md px-3 py-1 text-sm font-medium transition-colors',
              filters.status === tab.value || (tab.value === '' && !filters.status)
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Priority */}
      <select
        value={filters.priority ?? ''}
        onChange={(e) => onChange({ ...filters, priority: e.target.value as TaskPriority | '' })}
        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {PRIORITIES.map((p) => (
          <option key={p.value} value={p.value}>
            {p.label}
          </option>
        ))}
      </select>

      {/* Category */}
      <select
        value={filters.category ?? ''}
        onChange={(e) =>
          onChange({ ...filters, category: e.target.value as TaskCategory | '' })
        }
        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {CATEGORIES.map((c) => (
          <option key={c.value} value={c.value}>
            {c.label}
          </option>
        ))}
      </select>

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onChange({ status: '', priority: '', category: '' })}
          className="text-slate-500"
        >
          Clear filters
        </Button>
      )}
    </div>
  );
}
