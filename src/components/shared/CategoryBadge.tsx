import { Badge } from '@/components/ui/badge';
import { EmailCategory } from '@/types/email';
import { cn } from '@/lib/utils';

interface CategoryBadgeProps {
  category: EmailCategory;
  size?: 'sm' | 'md';
}

const categoryConfig: Record<EmailCategory, { label: string; className: string }> = {
  pricing: { label: '💰 Pricing', className: 'bg-green-100 text-green-700 border-green-200' },
  meeting: { label: '📅 Meeting', className: 'bg-purple-100 text-purple-700 border-purple-200' },
  support: { label: '🎧 Support', className: 'bg-orange-100 text-orange-700 border-orange-200' },
  project_update: {
    label: '📊 Project Update',
    className: 'bg-cyan-100 text-cyan-700 border-cyan-200',
  },
  general: { label: '📧 General', className: 'bg-gray-100 text-gray-600 border-gray-200' },
};

export function CategoryBadge({ category, size = 'md' }: CategoryBadgeProps) {
  const config = categoryConfig[category] ?? categoryConfig.general;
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
