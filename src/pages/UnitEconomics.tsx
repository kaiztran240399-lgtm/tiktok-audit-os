import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { demoSKUs } from '../data/demoData';
import { calculateUnitEconomics, runStressTest, formatVND, formatPct, formatMultiplier } from '../utils/calculations';
import SectionHeader from '../components/ui/SectionHeader';
import InsightCard from '../components/ui/InsightCard';
import Badge from '../components/ui/Badge';
import type { StressTestScenario } from '../types';
import { Info } from 'lucide-react';
import { useLanguage } from '../i18n/context';
import { uiTranslations } from '../i18n/translations/ui';

const stressScenarios: StressTestScenario[] = [
  { label: 'Baseline', discountChange: 0, affiliateChange: 0, adsCostChange: 0, refundChange: 0 },
  { label: 'Discount +10%', discountChange: -10, affiliateChange: 0, adsCostChange: 0, refundChange: 0 },
  { label: 'Affiliate +5%', discountChange: 0, affiliateChange: 5, adsCostChange: 0, refundChange: 0 },
  { label: 'Refund +4%', discountChange: 0, affiliateChange: 0, adsCostChange: 0, refundChange: 4 },
  { label: 'Worst Case', discountChange: -10, affiliateChange: 3, adsCostChange: 5, refundChange: 3 },
];

export default function UnitEconomics() {
  const { t, lang } = useLanguage();
  const [selectedSKU, setSelectedSKU] = useState(demoSKUs[0]);
  const economics = demoSKUs.map(sku => ({ sku, econ: calculateUnitEconomics(sku) }));
  const selectedEcon = calculateUnitEconomics(selectedSKU);

  const classificationBadge = (c: string) => {
    if (c === 'scalable') return <Badge variant="success">{t('unitEcon.classify.scalable')}</Badge>;
    if (c === 'borderline') return <Badge variant="warning">{t('unitEcon.classify.borderline')}</Badge>;
    return <Badge variant="danger">{t('unitEcon.classify.nonScalable')}</Badge>;
  };

  const statusBadge = (s: string) => {
    const map: Record<string, 'success' | 'info' | 'warning' | 'danger' | 'neutral'> = {
      hero: 'success', growing: 'info', borderline: 'warning', losing: 'danger', testing: 'neutral'
    };
    const labelKey = `unitEcon.status.${s}` as const;
    return <Badge variant={map[s] || 'neutral'}>{t(labelKey)}</Badge>;
  };

  const marginChartData = economics.map(({ sku, econ }) => ({
    name: sku.name.split(' ').slice(0, 2).join(' '),
    margin: Math.round(econ.contributionMarginPct),
    maxCPA: Math.round(econ.maxAllowableCPA / 1000),
    classification: econ.classification,
  }));

  const stressData = stressScenarios.map((scenario, i) => {
    const result = runStressTest(selectedSKU, scenario);
    return {
      scenario: uiTranslations.unitEcon.stressScenarios[i][lang],
      margin: Math.round(result.contributionMargin / 1000),
      viable: result.isViable,
    };
  });

  return (
    <div className="space-y-8">
      <SectionHeader
        title={t('unitEcon.title')}
        subtitle={t('unitEcon.subtitle')}
      />

      {/* Formula Reference */}
      <div className="bg-gray-900 rounded-xl p-5">
        <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">{t('unitEcon.formulas')}</p>
        <div className="grid grid-cols-4 gap-4">
          {[
            { labelKey: 'unitEcon.netRev', formula: 'Price × (1 − Platform% − Payment%)', color: 'text-indigo-300' },
            { labelKey: 'unitEcon.varCost', formula: 'COGS + Packaging + Shipping + Affiliate + Gift', color: 'text-blue-300' },
            { labelKey: 'unitEcon.contribMargin', formula: 'Net Revenue − Variable Cost', color: 'text-emerald-300' },
            { labelKey: 'unitEcon.maxCPA', formula: t('unitEcon.formulaMaxCPA'), color: 'text-amber-300' },
          ].map(f => (
            <div key={f.labelKey}>
              <p className={`text-xs font-bold mb-1 ${f.color}`}>{t(f.labelKey)}</p>
              <p className="text-gray-400 text-xs font-mono leading-relaxed">{f.formula}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SKU Table */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-800 text-sm">{t('unitEcon.tableTitle')}</h3>
          <p className="text-xs text-gray-400 mt-0.5">{t('unitEcon.tableHint')}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {[
                  t('unitEcon.colSKU'), t('unitEcon.colPrice'), t('unitEcon.colNetRev'),
                  t('unitEcon.colVarCost'), t('unitEcon.colCM'), t('unitEcon.colCMpct'),
                  t('unitEcon.colMaxCPA'), t('unitEcon.colMinROAS'), t('unitEcon.colTargetCPA'),
                  t('unitEcon.colStatus'), t('unitEcon.colScale'),
                ].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {economics
                .sort((a, b) => b.econ.contributionMarginPct - a.econ.contributionMarginPct)
                .map(({ sku, econ }) => (
                  <tr
                    key={sku.id}
                    onClick={() => setSelectedSKU(sku)}
                    className={`border-b border-gray-50 cursor-pointer transition-colors ${
                      selectedSKU.id === sku.id ? 'bg-indigo-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div>
                        <p className="text-sm font-semibold text-gray-900 whitespace-nowrap">{sku.name}</p>
                        <p className="text-xs text-gray-400">{sku.id} · {sku.category}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-700 whitespace-nowrap">{formatVND(sku.discountedPrice)}</td>
                    <td className="py-3 px-4 text-sm text-gray-700 whitespace-nowrap">{formatVND(econ.netRevenue)}</td>
                    <td className="py-3 px-4 text-sm text-gray-700 whitespace-nowrap">{formatVND(econ.variableCost)}</td>
                    <td className="py-3 px-4">
                      <span className={`text-sm font-bold ${econ.contributionMarginBeforeAds > 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                        {formatVND(econ.contributionMarginBeforeAds)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-sm font-bold ${
                        econ.contributionMarginPct >= 35 ? 'text-emerald-700' :
                        econ.contributionMarginPct >= 20 ? 'text-amber-700' : 'text-red-600'
                      }`}>
                        {formatPct(econ.contributionMarginPct)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-700 whitespace-nowrap">{formatVND(econ.maxAllowableCPA)}</td>
                    <td className="py-3 px-4 text-sm text-gray-700 whitespace-nowrap">{formatMultiplier(econ.minRequiredROAS)}</td>
                    <td className="py-3 px-4 text-sm text-gray-700 whitespace-nowrap">{formatVND(econ.recommendedTargetCPA)}</td>
                    <td className="py-3 px-4">{statusBadge(sku.status)}</td>
                    <td className="py-3 px-4">{classificationBadge(econ.classification)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Margin Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-bold text-gray-800 text-sm mb-4">{t('unitEcon.chartTitle')}</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={marginChartData} margin={{ top: 5, right: 10, left: 5, bottom: 40 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#6b7280' }} angle={-30} textAnchor="end" />
            <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} tickFormatter={(v) => `${v}%`} />
            <Tooltip formatter={(v) => `${v}%`} />
            <ReferenceLine y={35} stroke="#10b981" strokeDasharray="4 2" label={{ value: 'Scalable 35%', position: 'right', fontSize: 10, fill: '#10b981' }} />
            <ReferenceLine y={20} stroke="#f59e0b" strokeDasharray="4 2" label={{ value: 'Min 20%', position: 'right', fontSize: 10, fill: '#f59e0b' }} />
            <Bar dataKey="margin" radius={[4, 4, 0, 0]}>
              {marginChartData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={entry.classification === 'scalable' ? '#10b981' : entry.classification === 'borderline' ? '#f59e0b' : '#ef4444'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Selected SKU Detail */}
      <div className="grid grid-cols-2 gap-6">
        {/* Calculation Walkthrough — dark card */}
        <div className="bg-gray-900 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">{t('unitEcon.walkthruTitle')}</p>
              <p className="text-white font-bold text-sm mt-0.5">{selectedSKU.name}</p>
            </div>
            {classificationBadge(selectedEcon.classification)}
          </div>
          <div className="space-y-0">
            {[
              { labelKey: 'unitEcon.sellingPrice', value: formatVND(selectedSKU.discountedPrice), indent: 0, bold: false, color: 'text-white', bg: '' },
              { labelKey: 'unitEcon.platformFee', value: `−${formatVND(selectedSKU.discountedPrice * selectedSKU.platformFeePct)}`, indent: 1, bold: false, color: 'text-red-400', bg: '' },
              { labelKey: 'unitEcon.paymentFee', value: `−${formatVND(selectedSKU.discountedPrice * selectedSKU.paymentFeePct)}`, indent: 1, bold: false, color: 'text-red-400', bg: '' },
              { labelKey: 'unitEcon.netRevenue', value: formatVND(selectedEcon.netRevenue), indent: 0, bold: true, color: 'text-indigo-300', bg: 'bg-indigo-950 rounded px-2' },
              { labelKey: 'unitEcon.cogs', value: `−${formatVND(selectedSKU.cogs)}`, indent: 1, bold: false, color: 'text-red-400', bg: '' },
              { labelKey: 'unitEcon.packaging', value: `−${formatVND(selectedSKU.packagingCost)}`, indent: 1, bold: false, color: 'text-red-400', bg: '' },
              { labelKey: 'unitEcon.shipping', value: `−${formatVND(selectedSKU.shippingCost)}`, indent: 1, bold: false, color: 'text-red-400', bg: '' },
              { labelKey: 'unitEcon.affiliateCost', value: `−${formatVND(selectedSKU.discountedPrice * selectedSKU.affiliateCommissionPct)}`, indent: 1, bold: false, color: 'text-red-400', bg: '' },
              { labelKey: 'unitEcon.giftCost', value: `−${formatVND(selectedSKU.giftCost)}`, indent: 1, bold: false, color: 'text-red-400', bg: '' },
              { labelKey: 'unitEcon.contribResult', value: `${formatVND(selectedEcon.contributionMarginBeforeAds)} (${formatPct(selectedEcon.contributionMarginPct)})`, indent: 0, bold: true, color: selectedEcon.contributionMarginBeforeAds > 0 ? 'text-emerald-400' : 'text-red-400', bg: selectedEcon.contributionMarginBeforeAds > 0 ? 'bg-emerald-950 rounded px-2' : 'bg-red-950 rounded px-2' },
            ].map((row, i) => (
              <div key={i} className={`flex justify-between py-1.5 ${i > 0 ? 'border-t border-gray-800' : ''} ${row.bg}`} style={{ paddingLeft: row.indent * 16 }}>
                <span className={`text-sm ${row.bold ? 'font-bold text-gray-200' : 'text-gray-400'}`}>{t(row.labelKey)}</span>
                <span className={`text-sm font-mono ${row.bold ? 'font-bold' : ''} ${row.color}`}>{row.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-700 grid grid-cols-2 gap-3">
            <div className="bg-gray-800 rounded-lg p-3">
              <p className="text-xs text-gray-400">{t('unitEcon.maxCPA')}</p>
              <p className="text-base font-bold text-white mt-1">{formatVND(selectedEcon.maxAllowableCPA)}</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-3">
              <p className="text-xs text-gray-400">{t('unitEcon.minROAS')}</p>
              <p className="text-base font-bold text-white mt-1">{formatMultiplier(selectedEcon.minRequiredROAS)}</p>
            </div>
            <div className="bg-emerald-900 rounded-lg p-3 border border-emerald-700">
              <p className="text-xs text-emerald-300">{t('unitEcon.targetCPA25')}</p>
              <p className="text-base font-bold text-emerald-200 mt-1">{formatVND(selectedEcon.recommendedTargetCPA)}</p>
            </div>
            <div className="bg-emerald-900 rounded-lg p-3 border border-emerald-700">
              <p className="text-xs text-emerald-300">{t('unitEcon.targetROAS25')}</p>
              <p className="text-base font-bold text-emerald-200 mt-1">{formatMultiplier(selectedEcon.recommendedTargetROAS)}</p>
            </div>
          </div>
        </div>

        {/* Stress Test */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="font-bold text-gray-800 text-sm">{t('unitEcon.stressTitle')} — {selectedSKU.name}</h3>
            <div title={t('unitEcon.stressHint')} className="text-gray-400 cursor-help">
              <Info size={14} />
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={stressData} margin={{ top: 5, right: 10, left: 5, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="scenario" tick={{ fontSize: 10, fill: '#6b7280' }} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} tickFormatter={(v) => `${v}k`} />
              <Tooltip formatter={(v) => `${v}k VND`} />
              <ReferenceLine y={0} stroke="#ef4444" strokeWidth={2} />
              <Bar dataKey="margin" name="CM (000 VND)" radius={[4, 4, 0, 0]}>
                {stressData.map((entry) => (
                  <Cell key={entry.scenario} fill={entry.viable ? '#10b981' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-2">
            {stressData.map((s) => (
              <div key={s.scenario} className="flex justify-between items-center py-1.5 border-b border-gray-50">
                <span className="text-xs text-gray-600">{s.scenario}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold font-mono ${s.viable ? 'text-emerald-700' : 'text-red-600'}`}>
                    {formatVND(s.margin * 1000)} VND
                  </span>
                  <Badge variant={s.viable ? 'success' : 'danger'} size="sm">
                    {s.viable ? t('unitEcon.viable') : t('unitEcon.loss')}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risk Thresholds Panel */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
        <div className="mb-3">
          <h3 className="font-bold text-amber-900 text-sm">{t('unitEcon.thresholdTitle')} — {selectedSKU.name}</h3>
          <p className="text-xs text-amber-600 mt-0.5">{t('unitEcon.thresholdSubtitle')}</p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {(() => {
            const baseMarginPct = selectedEcon.contributionMarginPct;
            const price = selectedSKU.discountedPrice;
            // Scenario 1: Discount +10% → price effectively drops 10%
            const discountImpact = (price * 0.10) / (price > 0 ? price : 1) * 100;
            const newMarginDiscount = baseMarginPct - discountImpact * (1 - selectedSKU.platformFeePct - selectedSKU.paymentFeePct);
            // Scenario 2: Affiliate +3% → more commission
            const affiliateImpact = 3 * (1 - selectedSKU.platformFeePct - selectedSKU.paymentFeePct);
            const newMarginAff = baseMarginPct - affiliateImpact;
            // Scenario 3: Refund +5% → cost per unit increases
            const refundImpact = selectedSKU.discountedPrice * 0.05 / (price > 0 ? price : 1) * 100;
            const newMarginRefund = baseMarginPct - refundImpact * 0.5;
            return [
              {
                label: lang === 'vi' ? `Giảm giá +10% → CM: ${newMarginDiscount.toFixed(1)}%` : lang === 'zh' ? `折扣+10% → CM: ${newMarginDiscount.toFixed(1)}%` : `Discount +10% → CM: ${newMarginDiscount.toFixed(1)}%`,
                status: newMarginDiscount >= 35 ? 'scalable' : newMarginDiscount >= 20 ? 'borderline' : 'non-scalable',
              },
              {
                label: lang === 'vi' ? `Affiliate +3% → CM: ${newMarginAff.toFixed(1)}%` : lang === 'zh' ? `联盟佣金+3% → CM: ${newMarginAff.toFixed(1)}%` : `Affiliate +3% → CM: ${newMarginAff.toFixed(1)}%`,
                status: newMarginAff >= 35 ? 'scalable' : newMarginAff >= 20 ? 'borderline' : 'non-scalable',
              },
              {
                label: lang === 'vi' ? `Hoàn hàng +5% → CM: ${newMarginRefund.toFixed(1)}%` : lang === 'zh' ? `退款率+5% → CM: ${newMarginRefund.toFixed(1)}%` : `Refund +5% → CM: ${newMarginRefund.toFixed(1)}%`,
                status: newMarginRefund >= 35 ? 'scalable' : newMarginRefund >= 20 ? 'borderline' : 'non-scalable',
              },
            ];
          })().map((th, i) => (
            <div key={i} className="bg-white rounded-lg p-3 border border-amber-100">
              <p className="text-sm text-gray-700 font-medium">{th.label}</p>
              <div className="mt-2">
                {th.status === 'scalable' && <Badge variant="success" size="sm">{t('unitEcon.classify.scalable')}</Badge>}
                {th.status === 'borderline' && <Badge variant="warning" size="sm">{t('unitEcon.classify.borderline')}</Badge>}
                {th.status === 'non-scalable' && <Badge variant="danger" size="sm">{t('unitEcon.classify.nonScalable')}</Badge>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="space-y-3">
        {uiTranslations.unitEcon.insights.map((ins, i) => (
          <InsightCard key={i} type={ins.type} title={ins.title[lang]} body={ins.body[lang]} action={ins.action[lang]} />
        ))}
      </div>
    </div>
  );
}
