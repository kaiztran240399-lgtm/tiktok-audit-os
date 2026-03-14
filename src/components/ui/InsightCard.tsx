import clsx from 'clsx';
import { AlertTriangle, CheckCircle, Info, XCircle, ArrowRight } from 'lucide-react';

type InsightType = 'critical' | 'warning' | 'positive' | 'info';

interface InsightCardProps {
  type: InsightType;
  title: string;
  body: string;
  action?: string;
  compact?: boolean;
}

const styles: Record<InsightType, {
  border: string; bg: string; leftBar: string;
  icon: React.FC<{ size: number; className?: string }>;
  iconColor: string; titleColor: string;
}> = {
  critical: {
    border: 'border-gray-200',
    bg: 'bg-red-50',
    leftBar: 'bg-red-500',
    icon: XCircle,
    iconColor: 'text-red-500',
    titleColor: 'text-red-900',
  },
  warning: {
    border: 'border-gray-200',
    bg: 'bg-amber-50',
    leftBar: 'bg-amber-400',
    icon: AlertTriangle,
    iconColor: 'text-amber-500',
    titleColor: 'text-amber-900',
  },
  positive: {
    border: 'border-gray-200',
    bg: 'bg-emerald-50',
    leftBar: 'bg-emerald-500',
    icon: CheckCircle,
    iconColor: 'text-emerald-500',
    titleColor: 'text-emerald-900',
  },
  info: {
    border: 'border-gray-200',
    bg: 'bg-blue-50',
    leftBar: 'bg-blue-500',
    icon: Info,
    iconColor: 'text-blue-500',
    titleColor: 'text-blue-900',
  },
};

export default function InsightCard({ type, title, body, action, compact }: InsightCardProps) {
  const s = styles[type];
  const Icon = s.icon;

  return (
    <div className={clsx(
      'rounded-lg border overflow-hidden flex',
      s.border, s.bg,
      compact ? 'mt-3' : 'mt-0'
    )}>
      {/* Left accent bar */}
      <div className={clsx('w-1 shrink-0', s.leftBar)} />
      <div className={clsx('flex gap-3 min-w-0', compact ? 'p-3' : 'p-4')}>
        <Icon size={15} className={clsx(s.iconColor, 'shrink-0 mt-0.5')} />
        <div className="min-w-0">
          <p className={clsx('font-bold text-sm leading-tight', s.titleColor)}>{title}</p>
          <p className="text-xs text-gray-600 mt-1 leading-relaxed">{body}</p>
          {action && (
            <p className="text-xs font-semibold text-gray-700 mt-2 flex items-center gap-1">
              <ArrowRight size={10} className="shrink-0" /> {action}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
