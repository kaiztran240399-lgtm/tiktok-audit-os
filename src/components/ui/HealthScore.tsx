import clsx from 'clsx';
import { useLanguage } from '../../i18n/context';

interface HealthScoreProps {
  score: number;
  label: 'strong' | 'watch' | 'at-risk' | 'critical';
  large?: boolean;
}

const labelStyles = {
  strong:    { text: 'text-emerald-600', barColor: '#10b981', trackColor: '#d1fae5', badgeBg: 'bg-emerald-50',  badgeBorder: 'border-emerald-200', cardGlow: 'rgba(16,185,129,0.08)' },
  watch:     { text: 'text-amber-500',   barColor: '#f59e0b', trackColor: '#fef3c7', badgeBg: 'bg-amber-50',    badgeBorder: 'border-amber-200',   cardGlow: 'rgba(245,158,11,0.08)' },
  'at-risk': { text: 'text-orange-500',  barColor: '#f97316', trackColor: '#ffedd5', badgeBg: 'bg-orange-50',   badgeBorder: 'border-orange-200',  cardGlow: 'rgba(249,115,22,0.08)' },
  critical:  { text: 'text-red-500',     barColor: '#ef4444', trackColor: '#fee2e2', badgeBg: 'bg-red-50',      badgeBorder: 'border-red-200',     cardGlow: 'rgba(239,68,68,0.08)' },
};

function ArcGauge({ score, barColor, trackColor }: { score: number; barColor: string; trackColor: string }) {
  const radius = 60;
  const sw = 11;
  const cx = 80;
  const cy = 65;
  const circumference = Math.PI * radius;
  const progress = (score / 100) * circumference;
  const svgH = cy + sw / 2 + 3; // clip SVG right at the arc baseline

  const angle = (1 - score / 100) * Math.PI;
  const dotX = cx + radius * Math.cos(angle);
  const dotY = cy - radius * Math.sin(angle);

  return (
    <svg width="160" height={svgH} viewBox={`0 0 160 ${svgH}`}>
      <path
        d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
        fill="none" stroke={trackColor} strokeWidth={sw} strokeLinecap="round"
      />
      <path
        d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
        fill="none" stroke={barColor} strokeWidth={sw} strokeLinecap="round"
        strokeDasharray={`${progress} ${circumference}`}
        style={{ transition: 'stroke-dasharray 0.8s ease' }}
      />
      {score > 3 && score < 98 && (
        <circle cx={dotX} cy={dotY} r="5" fill="white" stroke={barColor} strokeWidth="2.5" />
      )}
    </svg>
  );
}

export default function HealthScore({ score, label, large }: HealthScoreProps) {
  const { t } = useLanguage();
  const s = labelStyles[label];
  const labelKey = label === 'at-risk' ? 'status.atRisk' : `status.${label}`;
  const descKey = label === 'at-risk' ? 'health.atRisk' : `health.${label}`;

  return (
    <div
      className="rounded-2xl border border-gray-100 p-5 h-full flex flex-col bg-white"
      style={{ boxShadow: `0 2px 16px ${s.cardGlow}, 0 1px 4px rgba(0,0,0,0.05)` }}
    >
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider leading-snug mb-4">
        {t('health.title')}
      </p>

      <div className="flex flex-col items-center">
        {/* Arc — SVG clipped at baseline, no number inside */}
        <ArcGauge score={score} barColor={s.barColor} trackColor={s.trackColor} />

        {/* Score sits below the arc opening, centered in the gap */}
        <div className="flex items-baseline gap-0.5 mt-2">
          <span className={clsx('font-black tracking-tight leading-none', large ? 'text-5xl' : 'text-4xl', s.text)}>
            {score}
          </span>
          <span className="text-gray-300 text-sm font-semibold">/100</span>
        </div>

        {/* Status pill */}
        <div className={clsx(
          'mt-3 px-4 py-1 rounded-full border text-sm font-bold tracking-tight',
          s.text, s.badgeBg, s.badgeBorder
        )}>
          {t(labelKey)}
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-3 leading-relaxed text-center">
        {t(descKey)}
      </p>
    </div>
  );
}
