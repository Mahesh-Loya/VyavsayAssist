import { Badge } from '@/components/ui/badge';
import { EmailPriority } from '@/types/email';
import { cn } from '@/lib/utils';

interface PriorityBadgeProps {
  priority: EmailPriority;
  size?: 'sm' | 'md';
}

const priorityConfig: Record<EmailPriority, { label: string; className: string }> = {
  urgent: { label: '🔴 Urgent', className: 'bg-red-100 text-red-700 border-red-200' },
  normal: { label: '🔵 Normal', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  low: { label: '⚪ Low', className: 'bg-gray-100 text-gray-600 border-gray-200' },
};

export function PriorityBadge({ priority, size = 'md' }: PriorityBadgeProps) {
  const config = priorityConfig[priority] ?? priorityConfig.normal;
  return (
    <Badge
      className={cn(
        'border font-medium',
        config.className,
        size === 'sm' ? 'px-1.5 py-0 text-[10px]' : ''
      )}
      variant="outline"
    >
      {config.label}
    </Badge>
  );
}
