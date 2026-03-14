import { useState } from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import { useLocalizedDemoData } from '../data/useLocalizedDemoData';
import Badge from '../components/ui/Badge';
import { Zap, Clock, Calendar, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import { useLanguage } from '../i18n/context';

type Horizon = '7-days' | '30-days' | '60-90-days';
type FunctionFilter = 'all' | 'ads' | 'creative' | 'sku' | 'affiliate' | 'livestream' | 'pricing' | 'reporting';

export default function ActionPlan() {
  const { t } = useLanguage();
  const { actions } = useLocalizedDemoData();
  const [activeHorizon, setActiveHorizon] = useState<Horizon>('7-days');
  const [functionFilter, setFunctionFilter] = useState<FunctionFilter>('all');

  const horizonConfig = {
    '7-days': { label: t('action.h7'), sublabel: t('action.h7sub'), icon: Zap, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
    '30-days': { label: t('action.h30'), sublabel: t('action.h30sub'), icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
    '60-90-days': { label: t('action.h90'), sublabel: t('action.h90sub'), icon: Calendar, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
  };

  const priorityConfig = {
    critical: { variant: 'danger' as const, label: t('action.priority.critical') },
    high: { variant: 'warning' as const, label: t('action.priority.high') },
    medium: { variant: 'info' as const, label: t('action.priority.medium') },
    low: { variant: 'neutral' as const, label: t('action.priority.low') },
  };

  const functionLabels: Record<string, string> = {
    ads: t('action.functions.ads'),
    creative: t('action.functions.creative'),
    sku: t('action.functions.sku'),
    affiliate: t('action.functions.affiliate'),
    livestream: t('action.functions.livestream'),
    pricing: t('action.functions.pricing'),
    reporting: t('action.functions.reporting'),
  };

  const difficultyBadge = (d: string) => {
    if (d === 'easy') return <Badge variant="success" size="sm">{t('action.difficulty.easy')}</Badge>;
    if (d === 'medium') return <Badge variant="warning" size="sm">{t('action.difficulty.medium')}</Badge>;
    return <Badge variant="danger" size="sm">{t('action.difficulty.hard')}</Badge>;
  };

  const filteredActions = actions.filter(a => {
    const horizonMatch = a.horizon === activeHorizon;
    const funcMatch = functionFilter === 'all' || a.function === functionFilter;
    return horizonMatch && funcMatch;
  });

  const allHorizons: Horizon[] = ['7-days', '30-days', '60-90-days'];

  return (
    <div className="space-y-8">
      <SectionHeader
        title={t('action.title')}
        subtitle={t('action.subtitle')}
      />

      {/* Horizon Selector */}
      <div className="grid grid-cols-3 gap-4">
        {allHorizons.map(h => {
          const conf = horizonConfig[h];
          const Icon = conf.icon;
          const count = actions.filter(a => a.horizon === h).length;
          return (
            <button
              key={h}
              onClick={() => setActiveHorizon(h)}
              className={clsx(
                'rounded-xl border p-4 text-left transition-all',
                activeHorizon === h ? `${conf.bg} ${conf.border} shadow-sm` : 'bg-white border-gray-200 hover:border-gray-300'
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon size={16} className={activeHorizon === h ? conf.color : 'text-gray-400'} />
                <span className={clsx('text-sm font-bold', activeHorizon === h ? conf.color : 'text-gray-700')}>{conf.label}</span>
                <span className={clsx('ml-auto text-xs font-bold px-2 py-0.5 rounded-full', activeHorizon === h ? `${conf.bg} ${conf.color}` : 'bg-gray-100 text-gray-500')}>
                  {count} {t('action.actions')}
                </span>
              </div>
              <p className="text-xs text-gray-500">{conf.sublabel}</p>
            </button>
          );
        })}
      </div>

      {/* Function Filter */}
      <div className="flex gap-2 flex-wrap">
        {(['all', 'ads', 'creative', 'sku', 'affiliate', 'livestream', 'pricing', 'reporting'] as FunctionFilter[]).map(f => (
          <button
            key={f}
            onClick={() => setFunctionFilter(f)}
            className={clsx(
              'px-3 py-1.5 text-xs font-semibold rounded-full border transition-all',
              functionFilter === f ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
            )}
          >
            {f === 'all' ? t('action.filterAll') : functionLabels[f]}
          </button>
        ))}
      </div>

      {/* Emergency Panel — 7-day horizon only */}
      {activeHorizon === '7-days' && (
        <div className="border-2 border-red-500 bg-red-950 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Zap size={16} className="text-red-400" />
            <p className="text-red-300 font-bold text-sm uppercase tracking-wider">{t('action.emergencyTitle')}</p>
          </div>
          <p className="text-red-200 text-xs mb-4">{t('action.emergencyDesc')}</p>
          <div className="grid grid-cols-2 gap-4">
            {actions.filter(a => a.horizon === '7-days' && a.priority === 'critical').map(a => (
              <div key={a.id} className="bg-red-900 border border-red-700 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-300 text-xs font-mono">{a.id}</span>
                  <Badge variant="danger" size="sm">{t('action.priority.critical')}</Badge>
                </div>
                <p className="text-white font-bold text-sm mb-1">{a.title}</p>
                <p className="text-red-200 text-xs leading-relaxed">{a.expectedImpact}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="space-y-4">
        {filteredActions.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
            <p className="text-gray-400 text-sm">{t('common.noData')}</p>
          </div>
        ) : filteredActions.sort((a, b) => {
          const order = { critical: 0, high: 1, medium: 2, low: 3 };
          return order[a.priority] - order[b.priority];
        }).map((action, i) => {
          const pConf = priorityConfig[action.priority];
          const hConf = horizonConfig[activeHorizon];
          return (
            <div key={action.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="flex items-stretch">
                <div className={clsx(
                  'w-1.5 shrink-0',
                  action.priority === 'critical' ? 'bg-red-500' :
                  action.priority === 'high' ? 'bg-amber-400' :
                  action.priority === 'medium' ? 'bg-blue-400' : 'bg-gray-300'
                )} />

                <div className="flex-1 p-5">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-xs font-bold text-gray-400">#{String(i + 1).padStart(2, '0')}</span>
                      <Badge variant={pConf.variant} size="sm" dot>{pConf.label}</Badge>
                      <Badge variant="neutral" size="sm">{functionLabels[action.function]}</Badge>
                      {difficultyBadge(action.difficulty)}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-400 shrink-0">
                      <span>{t('action.colOwner')}</span>
                      <span className="font-medium text-gray-600">{action.owner}</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-gray-900 text-sm mb-2">{action.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">{action.description}</p>

                  {/* Week 1 Steps — 7-day actions only */}
                  {action.horizon === '7-days' && action.week1Steps && action.week1Steps.length > 0 && (
                    <div className="bg-gray-50 rounded-lg p-3 mb-3">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">{t('action.week1StepsLabel')}</p>
                      <ol className="space-y-1">
                        {action.week1Steps.map((step, si) => (
                          <li key={si} className="flex gap-2 text-xs text-gray-700">
                            <span className="text-indigo-600 font-bold shrink-0">{'①②③④⑤'[si] || `${si + 1}.`}</span>
                            <span className="leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-100">
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">{t('action.colImpact')}</p>
                      <p className="text-xs text-gray-700 leading-relaxed">{action.expectedImpact}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">{t('action.colReason')}</p>
                      <p className="text-xs text-gray-700 leading-relaxed">{action.reasoning}</p>
                    </div>
                  </div>

                  {/* Success Metric */}
                  {action.successMetric && (
                    <div className="mt-3 pt-3 border-t border-emerald-100">
                      <p className="text-xs text-emerald-700 font-medium">
                        <span className="font-bold">{t('action.successMetricLabel')}:</span> {action.successMetric}
                      </p>
                    </div>
                  )}
                </div>

                <div className={clsx('w-12 flex items-center justify-center', hConf.bg, 'border-l border-gray-100')}>
                  <ChevronRight size={16} className={hConf.color} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Count Summary */}
      <div className="bg-gray-900 rounded-xl p-6">
        <p className="text-white font-bold text-sm mb-4">{t('action.roadmapTitle')}</p>
        <div className="grid grid-cols-3 gap-6">
          {allHorizons.map(h => {
            const hActions = actions.filter(a => a.horizon === h);
            const conf = horizonConfig[h];
            return (
              <div key={h}>
                <p className={`text-xs font-bold uppercase tracking-wide mb-2 ${conf.color}`}>{conf.label}</p>
                <div className="space-y-1.5">
                  {hActions.map(a => (
                    <div key={a.id} className="flex items-start gap-2">
                      <div className={clsx(
                        'w-1.5 h-1.5 rounded-full mt-1.5 shrink-0',
                        a.priority === 'critical' ? 'bg-red-500' :
                        a.priority === 'high' ? 'bg-amber-400' : 'bg-blue-400'
                      )} />
                      <p className="text-gray-300 text-xs leading-snug">{a.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
