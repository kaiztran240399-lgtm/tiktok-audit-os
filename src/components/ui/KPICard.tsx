import clsx from 'clsx';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KPICardProps {
  label: string;
  value: string;
  subValue?: string;
  trend?: number;
  trendLabel?: string;
  status?: 'positive' | 'negative' | 'neutral' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  tooltip?: string;
}

const statusConfig = {
  positive: {
    border: 'border-l-4 border-l-emerald-500 border-y border-r border-gray-200',
    trendBg: 'bg-emerald-50 text-emerald-700',
    trendIcon: 'text-emerald-600',
  },
  negative: {
    border: 'border-l-4 border-l-red-500 border-y border-r border-gray-200',
    trendBg: 'bg-red-50 text-red-700',
    trendIcon: 'text-red-600',
  },
  warning: {
    border: 'border-l-4 border-l-amber-400 border-y border-r border-gray-200',
    trendBg: 'bg-amber-50 text-amber-700',
    trendIcon: 'text-amber-600',
  },
  neutral: {
    border: 'border-l-4 border-l-gray-300 border-y border-r border-gray-200',
    trendBg: 'bg-gray-50 text-gray-600',
    trendIcon: 'text-gray-500',
  },
};

export default function KPICard({
  label, value, subValue, trend, trendLabel, status = 'neutral', size = 'md', tooltip
}: KPICardProps) {
  const s = statusConfig[status];

  const TrendIcon = trend !== undefined
    ? trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus
    : null;

  // For warning status, negative trend is bad, positive is sometimes still bad
  const trendIsGood = trend !== undefined && trend > 0;

  return (
    <div
      title={tooltip}
      className={clsx(
        'bg-white rounded-xl p-5 transition-all duration-150 cursor-default hover:shadow-md hover:-translate-y-px',
        s.border
      )}
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
    >
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide leading-tight mb-2">
        {label}
      </p>
      <p className={clsx(
        'font-bold text-gray-900 leading-none tracking-tight font-data',
        size === 'lg' ? 'text-3xl' : size === 'md' ? 'text-2xl' : 'text-xl'
      )}>
        {value}
      </p>
      {subValue && (
        <p className="text-xs text-gray-400 mt-1.5 leading-snug">{subValue}</p>
      )}
      {(trend !== undefined || trendLabel) && (
        <div className="mt-3 flex items-center gap-1.5">
          <span className={clsx(
            'inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-md',
            s.trendBg
          )}>
            {TrendIcon && <TrendIcon size={10} className="shrink-0" />}
            {trend !== undefined && (
              <span>{trend > 0 ? '+' : ''}{trend.toFixed(1)}%</span>
            )}
          </span>
          {trendLabel && (
            <span className="text-xs text-gray-400">{trendLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}
