import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { demoCreatives, demoSKUs } from '../data/demoData';
import SectionHeader from '../components/ui/SectionHeader';
import InsightCard from '../components/ui/InsightCard';
import Badge from '../components/ui/Badge';
import { formatVND, formatMultiplier, formatPct } from '../utils/calculations';
import { useLanguage } from '../i18n/context';
import { uiTranslations } from '../i18n/translations/ui';

export default function CreativeAudit() {
  const { t, lang } = useLanguage();

  const typeLabels: Record<string, string> = {
    'before-after': t('creative.types.before-after'),
    'problem-solution': t('creative.types.problem-solution'),
    testimonial: t('creative.types.testimonial'),
    demo: t('creative.types.demo'),
    'offer-led': t('creative.types.offer-led'),
    review: t('creative.types.review'),
    comparison: t('creative.types.comparison'),
    founder: t('creative.types.founder'),
    ugc: t('creative.types.ugc'),
  };

  const creatorLabels: Record<string, string> = {
    internal: t('creative.creators.internal'),
    koc: t('creative.creators.koc'),
    kol: t('creative.creators.kol'),
    'ugc-seeding': t('creative.creators.ugc-seeding'),
  };

  const statusBadge = (s: string) => {
    const variants: Record<string, 'success' | 'info' | 'warning' | 'danger' | 'neutral'> = {
      winning: 'success', testing: 'info', fatigued: 'warning', losing: 'danger'
    };
    const labelKey = `creative.status.${s}` as const;
    return <Badge variant={variants[s] || 'neutral'} dot>{t(labelKey)}</Badge>;
  };

  const winning = demoCreatives.filter(c => c.status === 'winning');
  const testing = demoCreatives.filter(c => c.status === 'testing');
  const losing = demoCreatives.filter(c => c.status === 'losing' || c.status === 'fatigued');

  const typeROAS = Object.entries(typeLabels).map(([type, label]) => {
    const items = demoCreatives.filter(c => c.type === type);
    if (!items.length) return null;
    const avgROAS = items.reduce((s, c) => s + c.roas, 0) / items.length;
    const avgCTR = items.reduce((s, c) => s + c.ctr, 0) / items.length;
    return { type: label, roas: parseFloat(avgROAS.toFixed(2)), ctr: parseFloat(avgCTR.toFixed(1)), count: items.length };
  }).filter(Boolean) as { type: string; roas: number; ctr: number; count: number }[];

  const winnersByThumbStop = [...demoCreatives].sort((a, b) => b.thumbStopRate - a.thumbStopRate);

  const winRate = (winning.length / demoCreatives.length) * 100;
  const avgThumbStop = demoCreatives.reduce((s, c) => s + c.thumbStopRate, 0) / demoCreatives.length;

  return (
    <div className="space-y-8">
      <SectionHeader
        title={t('creative.title')}
        subtitle={t('creative.subtitle')}
      />

      {/* Creative Health Summary */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { labelKey: 'creative.totalCreatives', value: demoCreatives.length.toString(), subKey: 'creative.inRotation', ok: true },
          { labelKey: 'creative.winningCreatives', value: `${winning.length} / ${demoCreatives.length}`, sub: `${t('creative.winRate')} ${winRate.toFixed(0)}%`, ok: winRate >= 40 },
          { labelKey: 'creative.thumbStop', value: `${avgThumbStop.toFixed(0)}%`, subKey: 'creative.benchmarkThumb', ok: avgThumbStop >= 50 },
          { labelKey: 'creative.velocity', value: '2.1/week', subKey: 'creative.targetVelocity', ok: false },
          { labelKey: 'creative.typesTested', value: `${new Set(demoCreatives.map(c => c.type)).size}/9`, subKey: 'creative.uniqueAngles', ok: true },
        ].map(k => (
          <div key={k.labelKey} className={`bg-white rounded-xl border p-4 ${k.ok ? 'border-gray-200' : 'border-amber-200 bg-amber-50'}`}>
            <p className="text-xs text-gray-500 font-medium">{t(k.labelKey)}</p>
            <p className={`text-xl font-bold mt-1 ${k.ok ? 'text-gray-900' : 'text-amber-800'}`}>
              {'sub' in k ? k.value : k.value}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              {'sub' in k ? (k as any).sub : t((k as any).subKey)}
            </p>
          </div>
        ))}
      </div>

      {/* ROAS by Creative Type Chart */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-gray-800 text-sm mb-4">{t('creative.roasChart')}</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={typeROAS} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: '#9ca3af' }} tickFormatter={(v) => `${v}x`} />
              <YAxis type="category" dataKey="type" tick={{ fontSize: 11, fill: '#374151' }} width={100} />
              <Tooltip formatter={(v: number) => [`${v.toFixed(2)}x ROAS`]} />
              <Bar dataKey="roas" radius={[0, 4, 4, 0]}>
                {typeROAS.map((entry) => (
                  <Cell key={entry.type} fill={entry.roas >= 8 ? '#10b981' : entry.roas >= 5 ? '#6366f1' : '#f59e0b'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Thumb-Stop Rate Ranking */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-gray-800 text-sm mb-4">{t('creative.thumbChart')}</h3>
          <div className="space-y-2">
            {winnersByThumbStop.map((c, i) => (
              <div key={c.id} className="flex items-center gap-3">
                <span className="text-xs text-gray-400 w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-xs text-gray-700 truncate font-medium">{c.name.split('—')[0].trim()}</p>
                    <span className={`text-xs font-bold ml-2 ${c.thumbStopRate >= 65 ? 'text-emerald-700' : c.thumbStopRate >= 50 ? 'text-amber-600' : 'text-red-500'}`}>
                      {c.thumbStopRate}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${c.thumbStopRate >= 65 ? 'bg-emerald-500' : c.thumbStopRate >= 50 ? 'bg-amber-400' : 'bg-red-400'}`}
                      style={{ width: `${c.thumbStopRate}%` }}
                    />
                  </div>
                </div>
                {statusBadge(c.status)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Creative Table */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-800 text-sm">{t('creative.tableTitle')}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {[
                  t('creative.colName'), t('creative.colType'), t('creative.colSKU'),
                  t('creative.colCreator'), t('creative.colHook'), t('creative.colSpend'),
                  'CTR', 'CPA', 'ROAS', t('creative.colThumb'), t('creative.colDuration'),
                  t('ads.colStatus'),
                ].map(h => (
                  <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...demoCreatives]
                .sort((a, b) => b.roas - a.roas)
                .map((c) => {
                  const sku = demoSKUs.find(s => s.id === c.skuId);
                  return (
                    <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 px-3">
                        <p className="text-xs font-semibold text-gray-900 max-w-[160px] leading-tight">{c.name}</p>
                      </td>
                      <td className="py-3 px-3">
                        <Badge variant="neutral" size="sm">{typeLabels[c.type]}</Badge>
                      </td>
                      <td className="py-3 px-3 text-xs text-gray-600">{sku?.name.split(' ').slice(0, 2).join(' ')}</td>
                      <td className="py-3 px-3">
                        <Badge variant={c.creatorType === 'kol' ? 'purple' : c.creatorType === 'koc' ? 'info' : 'neutral'} size="sm">
                          {creatorLabels[c.creatorType]}
                        </Badge>
                      </td>
                      <td className="py-3 px-3 text-xs text-gray-600 max-w-[140px] italic">
                        {(uiTranslations.creative.hookAngles as Record<string, { vi: string; zh: string; en: string }>)[c.id]?.[lang] ?? c.hookAngle}
                      </td>
                      <td className="py-3 px-3 text-xs font-mono text-gray-700">{formatVND(c.spend)}</td>
                      <td className="py-3 px-3">
                        <span className={`text-xs font-semibold ${c.ctr >= 3.5 ? 'text-emerald-700' : c.ctr >= 2.5 ? 'text-amber-600' : 'text-red-600'}`}>
                          {formatPct(c.ctr)}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-xs font-mono text-gray-700">{formatVND(c.cpa)}</td>
                      <td className="py-3 px-3">
                        <span className={`text-xs font-bold ${c.roas >= 8 ? 'text-emerald-700' : c.roas >= 5 ? 'text-amber-600' : 'text-red-600'}`}>
                          {formatMultiplier(c.roas)}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className={`text-xs font-semibold ${c.thumbStopRate >= 65 ? 'text-emerald-700' : c.thumbStopRate >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                          {c.thumbStopRate}%
                        </span>
                      </td>
                      <td className="py-3 px-3 text-xs text-gray-600">{c.videoDuration}s</td>
                      <td className="py-3 px-3">{statusBadge(c.status)}</td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pattern Analysis */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-emerald-200 p-5">
          <h3 className="font-bold text-emerald-800 text-sm mb-3">{t('creative.winPatterns')}</h3>
          <div className="space-y-2">
            {uiTranslations.creative.winPatternItems.map((p, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-emerald-500 text-sm mt-0.5">✓</span>
                <div>
                  <span className="text-sm font-semibold text-emerald-900">{p.pattern[lang]}</span>
                  <span className="text-xs text-gray-500 ml-2">{p.note[lang]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-red-200 p-5">
          <h3 className="font-bold text-red-800 text-sm mb-3">{t('creative.losePatterns')}</h3>
          <div className="space-y-2">
            {uiTranslations.creative.losePatternItems.map((p, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-red-500 text-sm mt-0.5">✗</span>
                <div>
                  <span className="text-sm font-semibold text-red-900">{p.pattern[lang]}</span>
                  <span className="text-xs text-gray-500 ml-2">{p.note[lang]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="space-y-3">
        {uiTranslations.creative.insights.map((ins, i) => (
          <InsightCard key={i} type={ins.type} title={ins.title[lang]} body={ins.body[lang]} action={ins.action[lang]} />
        ))}
      </div>
    </div>
  );
}
