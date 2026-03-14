import SectionHeader from '../components/ui/SectionHeader';
import Badge from '../components/ui/Badge';
import { AlertTriangle, AlertCircle, Info, Target, TrendingDown, Palette, GitBranch, Package, Layers, Settings } from 'lucide-react';
import { useLanguage } from '../i18n/context';
import { useLocalizedDemoData } from '../data/useLocalizedDemoData';
import { uiTranslations } from '../i18n/translations/ui';

const categoryIcons: Record<string, React.FC<{ size: number; className?: string }>> = {
  margin: TrendingDown,
  creative: Palette,
  channel: Layers,
  conversion: Target,
  structure: GitBranch,
  product: Package,
  operations: Settings,
};

export default function DiagnosticEngine() {
  const { t, lang } = useLanguage();
  const { bottlenecks } = useLocalizedDemoData();

  const severityConfig = {
    critical: { variant: 'danger' as const, bg: 'bg-red-50', border: 'border-red-200', headerBg: 'bg-red-100', text: 'text-red-900', icon: AlertCircle, iconColor: 'text-red-600', label: t('diag.severity.critical') },
    high: { variant: 'warning' as const, bg: 'bg-amber-50', border: 'border-amber-200', headerBg: 'bg-amber-100', text: 'text-amber-900', icon: AlertTriangle, iconColor: 'text-amber-600', label: t('diag.severity.high') },
    medium: { variant: 'info' as const, bg: 'bg-blue-50', border: 'border-blue-200', headerBg: 'bg-blue-100', text: 'text-blue-900', icon: Info, iconColor: 'text-blue-500', label: t('diag.severity.medium') },
    low: { variant: 'neutral' as const, bg: 'bg-gray-50', border: 'border-gray-200', headerBg: 'bg-gray-100', text: 'text-gray-900', icon: Info, iconColor: 'text-gray-400', label: t('diag.severity.low') },
  };

  const categoryLabels: Record<string, string> = {
    margin: t('diag.categories.margin'),
    creative: t('diag.categories.creative'),
    channel: t('diag.categories.channel'),
    conversion: t('diag.categories.conversion'),
    structure: t('diag.categories.structure'),
    product: t('diag.categories.product'),
    operations: t('diag.categories.operations'),
  };

  const critical = bottlenecks.filter(b => b.severity === 'critical');
  const high = bottlenecks.filter(b => b.severity === 'high');
  const medium = bottlenecks.filter(b => b.severity === 'medium');

  // Total recoverable revenue = sum of all costPerWeek × 4 weeks
  const totalRecoverable = bottlenecks.reduce((sum, b) => sum + (b.costPerWeek || 0) * 4, 0);
  const formatM = (v: number) => (v / 1000000).toFixed(1) + 'M';

  // Bottlenecks sorted by fixPriority for sequence panel
  const sortedByPriority = [...bottlenecks]
    .filter(b => b.fixPriority !== undefined)
    .sort((a, b) => (a.fixPriority ?? 99) - (b.fixPriority ?? 99));

  return (
    <div className="space-y-8">
      <SectionHeader
        title={t('diag.title')}
        subtitle={t('diag.subtitle')}
      />

      {/* Overview */}
      <div className="bg-gray-900 rounded-xl p-6">
        <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-4">{t('diag.summary')}</p>
        <div className="grid grid-cols-5 gap-4">
          {[
            { labelKey: 'diag.critical', count: critical.length, color: 'text-red-400', descKey: 'diag.critDesc' },
            { labelKey: 'diag.high', count: high.length, color: 'text-amber-400', descKey: 'diag.highDesc' },
            { labelKey: 'diag.medium', count: medium.length, color: 'text-blue-400', descKey: 'diag.medDesc' },
            { labelKey: 'diag.total', count: bottlenecks.length, color: 'text-white', descKey: 'diag.allDesc' },
          ].map(s => (
            <div key={s.labelKey}>
              <p className={`text-3xl font-black ${s.color}`}>{s.count}</p>
              <p className="text-white text-sm font-semibold mt-1">{t(s.labelKey)}</p>
              <p className="text-gray-500 text-xs mt-1">{t(s.descKey)}</p>
            </div>
          ))}
          <div className="border-l border-gray-700 pl-4">
            <p className="text-3xl font-black text-amber-400">{formatM(totalRecoverable)}</p>
            <p className="text-white text-sm font-semibold mt-1">{t('diag.recoverableTitle')}</p>
            <p className="text-gray-500 text-xs mt-1">VND</p>
          </div>
        </div>
      </div>

      {/* Diagnostic Logic Transparency */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-bold text-gray-800 text-sm mb-4">{t('diag.logicTitle')}</h3>
        <div className="grid grid-cols-3 gap-4">
          {uiTranslations.diagLogic.map(r => (
            <div key={r.trigger.en} className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs font-mono text-gray-500 mb-1">IF: {r.trigger[lang]}</p>
              <p className="text-xs font-bold text-gray-900">→ {r.diagnosis[lang]}</p>
              <p className="text-xs text-gray-500 mt-1">Fix: {r.action[lang]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Critical Bottlenecks */}
      {critical.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle size={16} className="text-red-600" />
            <h2 className="font-bold text-red-800 text-sm uppercase tracking-wider">{t('diag.critSection')}</h2>
            <Badge variant="danger">{critical.length} {t('diag.critIssueCount')}</Badge>
          </div>
          <div className="space-y-4">
            {critical.map(b => {
              const s = severityConfig[b.severity];
              const Icon = categoryIcons[b.category] || AlertCircle;
              return (
                <div key={b.id} className={`rounded-xl border ${s.bg} ${s.border} overflow-hidden`}>
                  <div className={`px-5 py-4 ${s.headerBg} flex items-center justify-between`}>
                    <div className="flex items-center gap-3">
                      <Icon size={16} className={s.iconColor} />
                      <h3 className={`font-bold text-sm ${s.text}`}>{b.title}</h3>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="neutral" size="sm">{categoryLabels[b.category]}</Badge>
                      <Badge variant={s.variant} size="sm" dot>{s.label}</Badge>
                    </div>
                  </div>
                  <div className="p-5 grid grid-cols-4 gap-5">
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">{t('diag.colProblem')}</p>
                      <p className="text-sm text-gray-800 leading-relaxed">{b.problem}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">{t('diag.colWhy')}</p>
                      <p className="text-sm text-gray-800 leading-relaxed">{b.whyItMatters}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">{t('diag.colEvidence')}</p>
                      <p className="text-sm text-gray-800 leading-relaxed">{b.evidence}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">{t('diag.colFix')}</p>
                      <p className="text-sm font-semibold text-gray-900 leading-relaxed">{b.recommendedFix}</p>
                    </div>
                  </div>
                  <div className={`px-5 py-3 bg-opacity-50 ${s.headerBg} border-t ${s.border}`}>
                    <p className="text-xs">
                      <span className="font-bold text-gray-700">{t('diag.bizRisk')}</span>
                      <span className="text-red-700 font-medium">{b.businessRisk}</span>
                    </p>
                  </div>
                  {/* Operator metrics footer */}
                  {(b.costPerWeek || b.timeToFix || b.fixROI) && (
                    <div className="px-5 py-3 bg-gray-900 border-t border-gray-700 flex flex-wrap gap-6">
                      {b.costPerWeek && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-amber-400 text-xs">💸</span>
                          <span className="text-gray-400 text-xs">{t('diag.costPerWeekLabel')}:</span>
                          <span className="text-amber-300 text-xs font-bold">{formatM(b.costPerWeek)} VND/{t('common.perWeek')}</span>
                        </div>
                      )}
                      {b.timeToFix && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-blue-400 text-xs">⏱</span>
                          <span className="text-gray-400 text-xs">{t('diag.timeToFixLabel')}:</span>
                          <span className="text-blue-300 text-xs font-bold">{b.timeToFix}</span>
                        </div>
                      )}
                      {b.fixROI && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-emerald-400 text-xs">📈</span>
                          <span className="text-gray-400 text-xs">{t('diag.fixROILabel')}:</span>
                          <span className="text-emerald-300 text-xs font-bold">{b.fixROI}</span>
                        </div>
                      )}
                      {b.unlockedBy && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-purple-400 text-xs">🔗</span>
                          <span className="text-gray-400 text-xs">{t('diag.solveFirstLabel')}:</span>
                          <span className="text-purple-300 text-xs font-bold">{b.unlockedBy}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* High Priority */}
      {high.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={16} className="text-amber-600" />
            <h2 className="font-bold text-amber-800 text-sm uppercase tracking-wider">{t('diag.highSection')}</h2>
            <Badge variant="warning">{high.length} {t('diag.critIssueCount')}</Badge>
          </div>
          <div className="space-y-4">
            {high.map(b => {
              const s = severityConfig[b.severity];
              const Icon = categoryIcons[b.category] || AlertTriangle;
              return (
                <div key={b.id} className={`rounded-xl border ${s.bg} ${s.border} overflow-hidden`}>
                  <div className={`px-5 py-4 ${s.headerBg} flex items-center justify-between`}>
                    <div className="flex items-center gap-3">
                      <Icon size={16} className={s.iconColor} />
                      <h3 className={`font-bold text-sm ${s.text}`}>{b.title}</h3>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="neutral" size="sm">{categoryLabels[b.category]}</Badge>
                      <Badge variant={s.variant} size="sm" dot>{s.label}</Badge>
                    </div>
                  </div>
                  <div className="p-5 grid grid-cols-4 gap-5">
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">{t('diag.colProblem')}</p>
                      <p className="text-sm text-gray-800 leading-relaxed">{b.problem}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">{t('diag.colWhy')}</p>
                      <p className="text-sm text-gray-800 leading-relaxed">{b.whyItMatters}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">{t('diag.colEvidenceShort')}</p>
                      <p className="text-sm text-gray-800 leading-relaxed">{b.evidence}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">{t('diag.colFix')}</p>
                      <p className="text-sm font-semibold text-gray-900 leading-relaxed">{b.recommendedFix}</p>
                    </div>
                  </div>
                  {/* Operator metrics footer */}
                  {(b.costPerWeek || b.timeToFix || b.fixROI) && (
                    <div className="px-5 py-3 bg-gray-900 border-t border-gray-700 flex flex-wrap gap-6">
                      {b.costPerWeek && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-amber-400 text-xs">💸</span>
                          <span className="text-gray-400 text-xs">{t('diag.costPerWeekLabel')}:</span>
                          <span className="text-amber-300 text-xs font-bold">{formatM(b.costPerWeek)} VND/{t('common.perWeek')}</span>
                        </div>
                      )}
                      {b.timeToFix && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-blue-400 text-xs">⏱</span>
                          <span className="text-gray-400 text-xs">{t('diag.timeToFixLabel')}:</span>
                          <span className="text-blue-300 text-xs font-bold">{b.timeToFix}</span>
                        </div>
                      )}
                      {b.fixROI && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-emerald-400 text-xs">📈</span>
                          <span className="text-gray-400 text-xs">{t('diag.fixROILabel')}:</span>
                          <span className="text-emerald-300 text-xs font-bold">{b.fixROI}</span>
                        </div>
                      )}
                      {b.unlockedBy && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-purple-400 text-xs">🔗</span>
                          <span className="text-gray-400 text-xs">{t('diag.solveFirstLabel')}:</span>
                          <span className="text-purple-300 text-xs font-bold">{b.unlockedBy}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Medium */}
      {medium.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Info size={16} className="text-blue-600" />
            <h2 className="font-bold text-blue-800 text-sm uppercase tracking-wider">{t('diag.medSection')}</h2>
            <Badge variant="info">{medium.length} {t('diag.critIssueCount')}</Badge>
          </div>
          <div className="space-y-3">
            {medium.map(b => {
              const s = severityConfig[b.severity];
              return (
                <div key={b.id} className={`rounded-xl border ${s.bg} ${s.border} p-4 flex gap-4`}>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={`font-bold text-sm ${s.text}`}>{b.title}</h3>
                      <Badge variant={s.variant} size="sm">{s.label}</Badge>
                    </div>
                    <p className="text-sm text-gray-700">{b.problem}</p>
                    <p className="text-xs text-gray-500 mt-2 font-medium">→ {b.recommendedFix}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {/* Fix Sequence Panel */}
      {sortedByPriority.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="mb-5">
            <h3 className="font-bold text-gray-900 text-base">{t('diag.fixSeqTitle')}</h3>
            <p className="text-xs text-gray-400 mt-1">{t('diag.fixSeqDesc')}</p>
          </div>
          <div className="flex items-start gap-2 overflow-x-auto pb-2">
            {sortedByPriority.map((b, i) => {
              const sev = severityConfig[b.severity];
              const isLast = i === sortedByPriority.length - 1;
              return (
                <div key={b.id} className="flex items-start gap-2 shrink-0">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
                      b.severity === 'critical' ? 'bg-red-100 text-red-700' :
                      b.severity === 'high' ? 'bg-amber-100 text-amber-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {i + 1}
                    </div>
                    <div className={`mt-2 px-3 py-2 rounded-lg border max-w-[140px] ${sev.bg} ${sev.border}`}>
                      <p className="text-xs font-bold text-gray-800 leading-tight">{b.id}</p>
                      <p className="text-xs text-gray-600 mt-0.5 leading-tight">{b.title.split(' ').slice(0, 4).join(' ')}…</p>
                      {b.timeToFix && (
                        <p className="text-xs text-gray-400 mt-1">⏱ {b.timeToFix}</p>
                      )}
                    </div>
                  </div>
                  {!isLast && (
                    <div className="flex items-center mt-3">
                      <div className="w-6 h-0.5 bg-gray-300" />
                      <span className="text-gray-400 text-xs">→</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
