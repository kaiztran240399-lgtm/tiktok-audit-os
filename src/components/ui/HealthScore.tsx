import clsx from 'clsx';
import { useLanguage } from '../../i18n/context';

interface HealthScoreProps {
  score: number;
  label: 'strong' | 'watch' | 'at-risk' | 'critical';
  large?: boolean;
}

const labelStyles = {
  strong:   { text: 'text-emerald-500', trackColor: '#d1fae5', barColor: '#10b981', bg: 'bg-white', border: 'border-gray-200' },
  watch:    { text: 'text-amber-500',   trackColor: '#fef3c7', barColor: '#f59e0b', bg: 'bg-white', border: 'border-gray-200' },
  'at-risk':{ text: 'text-orange-500',  trackColor: '#ffedd5', barColor: '#f97316', bg: 'bg-white', border: 'border-gray-200' },
  critical: { text: 'text-red-500',     trackColor: '#fee2e2', barColor: '#ef4444', bg: 'bg-white', border: 'border-gray-200' },
};

function ArcGauge({ score, barColor, trackColor }: { score: number; barColor: string; trackColor: string }) {
  const radius = 52;
  const cx = 70;
  const cy = 70;
  const circumference = Math.PI * radius; // half circle
  const progress = (score / 100) * circumference;

  // Arc from -180deg to 0deg (left to right half circle)
  const startX = cx - radius;
  const startY = cy;
  const endX = cx + radius;
  const endY = cy;

  return (
    <svg width="140" height="80" viewBox="0 0 140 80">
      {/* Track */}
      <path
        d={`M ${startX} ${startY} A ${radius} ${radius} 0 0 1 ${endX} ${endY}`}
        fill="none"
        stroke={trackColor}
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Progress */}
      <path
        d={`M ${startX} ${startY} A ${radius} ${radius} 0 0 1 ${endX} ${endY}`}
        fill="none"
        stroke={barColor}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={`${progress} ${circumference}`}
        style={{ transition: 'stroke-dasharray 0.6s ease' }}
      />
    </svg>
  );
}

export default function HealthScore({ score, label, large }: HealthScoreProps) {
  const { t } = useLanguage();
  const s = labelStyles[label];
  const labelKey = label === 'at-risk' ? 'status.atRisk' : `status.${label}`;
  const descKey = label === 'at-risk' ? 'health.atRisk' : `health.${label}`;

  return (
    <div className={clsx(
      'rounded-xl border p-5 h-full flex flex-col',
      s.bg, s.border
    )}
    style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
    >
      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">{t('health.title')}</p>

      {/* Gauge */}
      <div className="relative flex justify-center -mb-2">
        <ArcGauge score={score} barColor={s.barColor} trackColor={s.trackColor} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center pb-1">
          <span className={clsx('font-black leading-none tracking-tight font-data', large ? 'text-5xl' : 'text-4xl', s.text)}>
            {score}
          </span>
          <span className="text-gray-300 text-sm ml-0.5">/100</span>
        </div>
      </div>

      {/* Label */}
      <div className="text-center mt-3">
        <span className={clsx('text-lg font-black tracking-tight', s.text)}>
          {t(labelKey)}
        </span>
      </div>

      <p className="text-xs text-gray-400 mt-2 leading-relaxed text-center">{t(descKey)}</p>
    </div>
  );
}
