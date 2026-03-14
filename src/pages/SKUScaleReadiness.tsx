import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { demoSKUs, demoCampaigns, demoCreatives } from '../data/demoData';
import { calculateUnitEconomics, calculateScaleReadiness, formatVND, formatPct } from '../utils/calculations';
import SectionHeader from '../components/ui/SectionHeader';
import InsightCard from '../components/ui/InsightCard';
import Badge from '../components/ui/Badge';
import { useLanguage } from '../i18n/context';
import type { Lang } from '../i18n/context';
import { uiTranslations } from '../i18n/translations/ui';

function buildScaleData(t: (key: string) => string, lang: Lang) {
  const classificationStyles = {
    'ready-to-scale': { label: t('sku.readyToScale'), variant: 'success' as const, bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-800' },
    'needs-optimization': { label: t('sku.needsOpt'), variant: 'warning' as const, bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800' },
    'test-further': { label: t('sku.testFurther'), variant: 'info' as const, bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800' },
    'stop': { label: t('sku.stop'), variant: 'danger' as const, bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800' },
  };

  return { classificationStyles, data: demoSKUs.map(sku => {
    const econ = calculateUnitEconomics(sku);
    const skuCampaigns = demoCampaigns.filter(c => c.skuId === sku.id && c.date.startsWith('2024-12'));
    const skuCreatives = demoCreatives.filter(c => c.skuId === sku.id);
    const winningCreatives = skuCreatives.filter(c => c.status === 'winning').length;

    const avgROAS = skuCampaigns.length ? skuCampaigns.reduce((s, c) => s + c.roas, 0) / skuCampaigns.length : 0;
    const avgCVR = skuCampaigns.length ? skuCampaigns.reduce((s, c) => s + c.cvr, 0) / skuCampaigns.length : 0;

    const score = calculateScaleReadiness({
      contributionMarginPct: econ.contributionMarginPct,
      avgCVR,
      avgROAS,
      targetROAS: econ.recommendedTargetROAS,
      creativeCount: skuCreatives.length,
      winningCreatives,
      refundRate: sku.refundRatePct,
    });

    const marginScore = Math.min(100, (econ.contributionMarginPct / 50) * 100);
    const conversionScore = Math.min(100, (avgCVR / 2.0) * 100);
    const creativeScore = Math.min(100, ((winningCreatives / Math.max(1, skuCreatives.length)) * 80) + (skuCreatives.length >= 3 ? 20 : 0));
    const volumeScore = Math.min(100, (sku.unitsSold / 2000) * 100);
    const riskScore = 100 - Math.min(100, (sku.refundRatePct / 0.10) * 100);

    let classification: keyof typeof classificationStyles;
    if (score >= 70) classification = 'ready-to-scale';
    else if (score >= 50) classification = 'needs-optimization';
    else if (score >= 30) classification = 'test-further';
    else classification = 'stop';

    const recommendedChannels: string[] = [];
    if (econ.contributionMarginPct >= 35 && avgROAS >= econ.recommendedTargetROAS) recommendedChannels.push(t('sku.channels.Paid Ads'));
    if (econ.contributionMarginPct >= 30) recommendedChannels.push(t('sku.channels.Affiliate'));
    if (sku.aovImpact >= 1.3) recommendedChannels.push(t('sku.channels.Bundle'));
    if (sku.unitsSold >= 500) recommendedChannels.push(t('sku.channels.Livestream'));

    let primaryAction = '';
    if (classification === 'ready-to-scale') primaryAction = uiTranslations.sku.primaryActions.readyToScale[lang];
    else if (classification === 'needs-optimization') primaryAction = uiTranslations.sku.primaryActions.needsOpt[lang];
    else if (classification === 'test-further') primaryAction = uiTranslations.sku.primaryActions.testFurther[lang];
    else primaryAction = uiTranslations.sku.primaryActions.stop[lang];

    return {
      skuId: sku.id, name: sku.name, category: sku.category, status: sku.status,
      overallScore: score, marginScore: Math.round(marginScore), conversionScore: Math.round(conversionScore),
      creativeScore: Math.round(creativeScore), volumeScore: Math.round(volumeScore), riskScore: Math.round(riskScore),
      classification, recommendedChannels: recommendedChannels.length ? recommendedChannels : [t('sku.channels.Review Strategy')],
      primaryAction, econ, classificationStyles,
    };
  }).sort((a, b) => b.overallScore - a.overallScore) };
}

export default function SKUScaleReadiness() {
  const { t, lang } = useLanguage();
  const { classificationStyles, data: scaleData } = buildScaleData(t, lang);

  const ready = scaleData.filter(s => s.classification === 'ready-to-scale');
  const needsOpt = scaleData.filter(s => s.classification === 'needs-optimization');
  const testFurther = scaleData.filter(s => s.classification === 'test-further');
  const stop = scaleData.filter(s => s.classification === 'stop');
  const radarSKU = scaleData[0];

  return (
    <div className="space-y-8">
      <SectionHeader
        title={t('sku.title')}
        subtitle={t('sku.subtitle')}
      />

      {/* Summary Grid */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { labelKey: 'sku.readyToScale', count: ready.length, items: ready.map(s => s.name.split(' ').slice(0, 2).join(' ')), style: classificationStyles['ready-to-scale'] },
          { labelKey: 'sku.needsOpt', count: needsOpt.length, items: needsOpt.map(s => s.name.split(' ').slice(0, 2).join(' ')), style: classificationStyles['needs-optimization'] },
          { labelKey: 'sku.testFurther', count: testFurther.length, items: testFurther.map(s => s.name.split(' ').slice(0, 2).join(' ')), style: classificationStyles['test-further'] },
          { labelKey: 'sku.stop', count: stop.length, items: stop.map(s => s.name.split(' ').slice(0, 2).join(' ')), style: classificationStyles['stop'] },
        ].map(group => (
          <div key={group.labelKey} className={`rounded-xl border p-4 ${group.style.bg} ${group.style.border}`}>
            <p className={`text-xs font-bold uppercase tracking-wide ${group.style.text}`}>{t(group.labelKey)}</p>
            <p className={`text-4xl font-black mt-1 ${group.style.text}`}>{group.count}</p>
            <div className="mt-2 space-y-1">
              {group.items.map(name => (
                <p key={name} className="text-xs text-gray-600">· {name}</p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Scale Readiness Table */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-800 text-sm">{t('sku.tableTitle')}</h3>
          <p className="text-xs text-gray-400 mt-0.5">{t('sku.tableHint')}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {[
                  t('sku.colRank'), t('sku.colSKU'), t('sku.colScore'),
                  t('sku.colMargin'), t('sku.colConv'), t('sku.colCreative'),
                  t('sku.colVolume'), t('sku.colRisk'), t('sku.colClassify'),
                  t('sku.colChannels'), t('sku.colAction'),
                ].map(h => (
                  <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scaleData.map((s, i) => {
                const style = classificationStyles[s.classification];
                const riskLabel = s.riskScore >= 70 ? t('sku.riskLow') : s.riskScore >= 50 ? t('sku.riskMed') : t('sku.riskHigh');
                return (
                  <tr key={s.skuId} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 px-3 text-xs text-gray-400">{i + 1}</td>
                    <td className="py-3 px-3">
                      <p className="text-xs font-semibold text-gray-900">{s.name}</p>
                      <p className="text-xs text-gray-400">{s.category}</p>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <span className={`text-base font-black ${style.text}`}>{s.overallScore}</span>
                      </div>
                    </td>
                    {[s.marginScore, s.conversionScore, s.creativeScore, s.volumeScore].map((score, j) => (
                      <td key={j} className="py-3 px-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-10 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${score >= 70 ? 'bg-emerald-500' : score >= 40 ? 'bg-amber-400' : 'bg-red-400'}`}
                              style={{ width: `${score}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-600">{score}</span>
                        </div>
                      </td>
                    ))}
                    <td className="py-3 px-3">
                      <span className={`text-xs font-bold ${s.riskScore >= 70 ? 'text-emerald-700' : s.riskScore >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                        {riskLabel}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <Badge variant={style.variant} size="sm">{style.label}</Badge>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        {s.recommendedChannels.map(ch => (
                          <Badge key={ch} variant="neutral" size="sm">{ch}</Badge>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <p className="text-xs text-gray-600 max-w-[180px] leading-snug">{s.primaryAction}</p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Radar Chart for Top SKU */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-gray-800 text-sm mb-1">{t('sku.radarTitle')} — {radarSKU.name}</h3>
          <p className="text-xs text-gray-400 mb-4">{t('sku.radarSub')}</p>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={[
              { axis: t('sku.colMargin'), value: radarSKU.marginScore },
              { axis: t('sku.colConv'), value: radarSKU.conversionScore },
              { axis: t('sku.colCreative'), value: radarSKU.creativeScore },
              { axis: t('sku.colVolume'), value: radarSKU.volumeScore },
              { axis: t('sku.riskLow'), value: radarSKU.riskScore },
            ]}>
              <PolarGrid stroke="#f3f4f6" />
              <PolarAngleAxis dataKey="axis" tick={{ fontSize: 11, fill: '#6b7280' }} />
              <Radar name={radarSKU.name} dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={2} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-gray-800 text-sm mb-4">{t('sku.heroTitle')}</h3>
          <div className="space-y-3">
            {scaleData.filter(s => s.classification === 'ready-to-scale' || s.classification === 'needs-optimization').slice(0, 5).map(s => (
              <div key={s.skuId} className="flex items-center justify-between py-2 border-b border-gray-50">
                <div>
                  <p className="text-xs font-semibold text-gray-800">{s.name.split(' ').slice(0, 3).join(' ')}</p>
                  <p className="text-xs text-gray-400 mt-0.5">CM: {formatPct(s.econ.contributionMarginPct)} · Max CPA: {formatVND(s.econ.maxAllowableCPA)}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-indigo-700">{s.overallScore}</p>
                  <Badge variant={classificationStyles[s.classification].variant} size="sm">{classificationStyles[s.classification].label}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {uiTranslations.sku.insights.map((ins, i) => (
          <InsightCard key={i} type={ins.type} title={ins.title[lang]} body={ins.body[lang]} action={ins.action[lang]} />
        ))}
      </div>
    </div>
  );
}
