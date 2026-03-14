import { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { demoCampaigns, demoSKUs } from '../data/demoData';
import { calculateUnitEconomics, diagnoseCampaign, formatVND, formatPct, formatMultiplier } from '../utils/calculations';
import SectionHeader from '../components/ui/SectionHeader';
import InsightCard from '../components/ui/InsightCard';
import Badge from '../components/ui/Badge';
import { useLanguage } from '../i18n/context';
import { uiTranslations } from '../i18n/translations/ui';

const statusColors: Record<string, string> = {
  scale: '#10b981', stable: '#6366f1', watch: '#f59e0b', kill: '#ef4444', testing: '#6b7280'
};

export default function AdsPerformance() {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'scale' | 'watch' | 'kill'>('all');
  const [selectedMonth] = useState('2024-12');

  const statusBadge = (s: string) => {
    const variants: Record<string, 'success' | 'info' | 'warning' | 'danger' | 'neutral'> = {
      scale: 'success', stable: 'info', watch: 'warning', kill: 'danger', testing: 'neutral'
    };
    const labelKey = `ads.status.${s}` as const;
    return <Badge variant={variants[s] || 'neutral'}>{t(labelKey)}</Badge>;
  };

  const campaigns = demoCampaigns.filter(c => {
    const monthMatch = c.date.startsWith(selectedMonth);
    const statusMatch = filter === 'all' || c.status === filter || (filter === 'watch' && (c.status === 'watch' || c.status === 'testing'));
    return monthMatch && statusMatch;
  });

  const getCampaignEcon = (skuId: string) => {
    const sku = demoSKUs.find(s => s.id === skuId);
    if (!sku) return null;
    return calculateUnitEconomics(sku);
  };

  const scatterData = demoCampaigns
    .filter(c => c.date.startsWith('2024-12'))
    .map(c => {
      const econ = getCampaignEcon(c.skuId);
      return {
        name: c.campaignName.split('—')[0].trim(),
        roas: c.roas,
        cpa: Math.round(c.cpa / 1000),
        spend: c.spend,
        status: c.status,
        maxCPA: econ ? Math.round(econ.maxAllowableCPA / 1000) : 0,
      };
    });

  const decCampaigns = demoCampaigns.filter(c => c.date.startsWith('2024-12'));
  const totalSpend = decCampaigns.reduce((s, c) => s + c.spend, 0);
  const totalRevenue = decCampaigns.reduce((s, c) => s + c.revenue, 0);
  const totalOrders = decCampaigns.reduce((s, c) => s + c.orders, 0);
  const portfolioROAS = totalRevenue / totalSpend;
  const portfolioCPA = totalSpend / totalOrders;

  return (
    <div className="space-y-8">
      <SectionHeader
        title={t('ads.title')}
        subtitle={t('ads.subtitle')}
      />

      {/* Portfolio Summary */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { labelKey: 'ads.totalSpend', value: formatVND(totalSpend) + ' VND', subKey: 'ads.decCampaigns' },
          { labelKey: 'ads.totalRev', value: formatVND(totalRevenue) + ' VND', subKey: 'ads.fromPaid' },
          { labelKey: 'ads.portfolioROAS', value: formatMultiplier(portfolioROAS), subKey: 'ads.blended' },
          { labelKey: 'ads.portfolioCPA', value: formatVND(portfolioCPA) + ' VND', subKey: 'ads.avgCost' },
          { labelKey: 'executive.totalOrders', value: totalOrders.toLocaleString(), subKey: 'ads.fromPaid' },
        ].map(k => (
          <div key={k.labelKey} className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs text-gray-500 font-medium">{t(k.labelKey)}</p>
            <p className="text-xl font-bold text-gray-900 mt-1">{k.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{t(k.subKey)}</p>
          </div>
        ))}
      </div>

      {/* Scatter: ROAS vs CPA */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-bold text-gray-800 text-sm mb-1">{t('ads.scatterTitle')}</h3>
        <p className="text-xs text-gray-400 mb-4">{t('ads.scatterHint')} {t('common.bubbleSize')}</p>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis
              dataKey="cpa"
              name="CPA (k VND)"
              type="number"
              tick={{ fontSize: 10, fill: '#9ca3af' }}
              label={{ value: 'CPA (k VND) →', position: 'insideBottom', offset: -5, fontSize: 11, fill: '#6b7280' }}
            />
            <YAxis
              dataKey="roas"
              name="ROAS"
              type="number"
              tick={{ fontSize: 10, fill: '#9ca3af' }}
              label={{ value: 'ROAS →', angle: -90, position: 'insideLeft', fontSize: 11, fill: '#6b7280' }}
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload;
                  return (
                    <div className="bg-white border border-gray-200 rounded-lg p-3 shadow text-xs">
                      <p className="font-bold text-gray-800 mb-1">{d.name}</p>
                      <p>ROAS: <span className="font-semibold">{d.roas.toFixed(2)}x</span></p>
                      <p>CPA: <span className="font-semibold">{d.cpa}k VND</span></p>
                      <p>Spend: <span className="font-semibold">{formatVND(d.spend)} VND</span></p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <ReferenceLine y={4} stroke="#6366f1" strokeDasharray="4 2" label={{ value: 'Min ROAS 4x', position: 'right', fontSize: 10, fill: '#6366f1' }} />
            <ReferenceLine x={80} stroke="#f59e0b" strokeDasharray="4 2" label={{ value: 'Max CPA 80k', position: 'top', fontSize: 10, fill: '#f59e0b' }} />
            <Scatter data={scatterData} shape="circle">
              {scatterData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={statusColors[entry.status]}
                  fillOpacity={0.8}
                  r={Math.max(8, Math.min(20, Math.sqrt(entry.spend / 1_000_000) * 3))}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-3 flex-wrap">
          {Object.entries(statusColors).map(([status, color]) => (
            <div key={status} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
              <span className="text-xs text-gray-600 capitalize">{t(`ads.status.${status}`)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        {(['all', 'scale', 'watch', 'kill'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all capitalize ${
              filter === f
                ? 'bg-gray-900 text-white border-gray-900'
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
            }`}
          >
            {f === 'all' ? t('ads.filterAll') : t(`ads.status.${f}`)}
          </button>
        ))}
      </div>

      {/* Campaign Table */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-800 text-sm">{t('ads.tableTitle')}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {[
                  t('ads.colCampaign'), t('ads.colSKU'), t('ads.colSpend'), t('ads.colROAS'),
                  t('ads.colCPA'), t('ads.colMaxCPA'), t('ads.colCPAvMax'), t('ads.colCTR'),
                  t('ads.colCVR'), t('ads.colOrders'), t('ads.colStatus'), t('ads.colDiagnosis'),
                ].map(h => (
                  <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c) => {
                const sku = demoSKUs.find(s => s.id === c.skuId);
                const econ = getCampaignEcon(c.skuId);
                const maxCPA = econ?.maxAllowableCPA || 0;
                const cpaRatio = maxCPA ? (c.cpa / maxCPA) : 0;
                const diag = econ ? diagnoseCampaign({
                  ctr: c.ctr, cvr: c.cvr, cpa: c.cpa, roas: c.roas, maxAllowableCPA: maxCPA
                }) : null;

                return (
                  <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 px-3">
                      <p className="text-xs font-semibold text-gray-900 max-w-[180px] leading-tight">{c.campaignName}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{c.adGroup.split('|')[0].trim()}</p>
                    </td>
                    <td className="py-3 px-3">
                      <p className="text-xs text-gray-700">{sku?.name.split(' ').slice(0, 3).join(' ')}</p>
                    </td>
                    <td className="py-3 px-3 text-xs font-mono text-gray-700">{formatVND(c.spend)}</td>
                    <td className="py-3 px-3">
                      <span className={`text-xs font-bold ${c.roas >= 4 ? 'text-emerald-700' : c.roas >= 2.5 ? 'text-amber-600' : 'text-red-600'}`}>
                        {formatMultiplier(c.roas)}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-xs font-mono text-gray-700">{formatVND(c.cpa)}</td>
                    <td className="py-3 px-3 text-xs font-mono text-gray-500">{maxCPA ? formatVND(maxCPA) : '—'}</td>
                    <td className="py-3 px-3">
                      <span className={`text-xs font-bold ${cpaRatio > 1.2 ? 'text-red-600' : cpaRatio > 1.0 ? 'text-amber-600' : 'text-emerald-700'}`}>
                        {maxCPA ? `${(cpaRatio * 100).toFixed(0)}%` : '—'}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`text-xs font-semibold ${c.ctr >= 3 ? 'text-emerald-700' : c.ctr >= 2 ? 'text-amber-600' : 'text-red-600'}`}>
                        {formatPct(c.ctr)}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`text-xs font-semibold ${c.cvr >= 1.5 ? 'text-emerald-700' : c.cvr >= 0.8 ? 'text-amber-600' : 'text-red-600'}`}>
                        {formatPct(c.cvr)}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-xs text-gray-700">{c.orders.toLocaleString()}</td>
                    <td className="py-3 px-3">{statusBadge(c.status)}</td>
                    <td className="py-3 px-3">
                      {diag && (
                        <span className={`text-xs font-medium ${
                          diag.severity === 'critical' ? 'text-red-600' :
                          diag.severity === 'warning' ? 'text-amber-600' : 'text-emerald-600'
                        }`}>
                          {t(diag.key)}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Funnel Analysis */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-bold text-gray-800 text-sm mb-4">{t('ads.funnelTitle')}</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {[
                  t('ads.colCampaign'), t('ads.colImpressions'), t('ads.colClicks'),
                  t('ads.colPageViews'), t('ads.colAddToCart'), t('ads.colCheckout'),
                  t('ads.colOrdersCVR'), t('ads.colDropoff'),
                ].map(h => (
                  <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {demoCampaigns.filter(c => c.date.startsWith('2024-12')).slice(0, 6).map((c) => {
                const clickToPV = c.productPageViews / c.clicks;
                const pvToCart = c.addToCart / c.productPageViews;
                const cartToCheckout = c.checkoutInitiated / c.addToCart;
                const checkoutToOrder = c.orders / c.checkoutInitiated;

                const isNoLeakage = !(pvToCart < 0.10 || cartToCheckout < 0.55 || checkoutToOrder < 0.75 || clickToPV < 0.65);
                const weakestStage =
                  pvToCart < 0.10 ? t('ads.funnelLeaks.pdpCart') :
                  cartToCheckout < 0.55 ? t('ads.funnelLeaks.cartCheckout') :
                  checkoutToOrder < 0.75 ? t('ads.funnelLeaks.checkoutOrder') :
                  clickToPV < 0.65 ? t('ads.funnelLeaks.clickPdp') :
                  t('ads.funnelLeaks.noLeakage');

                return (
                  <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-2 px-3 text-xs font-semibold text-gray-800 max-w-[160px]">{c.campaignName.split('—')[0]}</td>
                    <td className="py-2 px-3 text-xs text-gray-600">{c.impressions.toLocaleString()}</td>
                    <td className="py-2 px-3">
                      <span className="text-xs text-gray-700">{c.clicks.toLocaleString()}</span>
                      <span className={`text-xs ml-1 font-semibold ${c.ctr >= 3 ? 'text-emerald-600' : 'text-amber-600'}`}>({formatPct(c.ctr)})</span>
                    </td>
                    <td className="py-2 px-3 text-xs text-gray-600">{c.productPageViews.toLocaleString()}</td>
                    <td className="py-2 px-3 text-xs text-gray-600">{c.addToCart.toLocaleString()}</td>
                    <td className="py-2 px-3 text-xs text-gray-600">{c.checkoutInitiated.toLocaleString()}</td>
                    <td className="py-2 px-3">
                      <span className="text-xs text-gray-700">{c.orders.toLocaleString()}</span>
                      <span className={`text-xs ml-1 font-semibold ${c.cvr >= 1.5 ? 'text-emerald-600' : c.cvr >= 0.8 ? 'text-amber-600' : 'text-red-600'}`}>({formatPct(c.cvr)})</span>
                    </td>
                    <td className="py-2 px-3">
                      <span className={`text-xs font-medium ${isNoLeakage ? 'text-emerald-600' : 'text-amber-700'}`}>
                        {weakestStage}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Insights */}
      <div className="space-y-3">
        {uiTranslations.ads.insights.map((ins, i) => (
          <InsightCard key={i} type={ins.type} title={ins.title[lang]} body={ins.body[lang]} action={ins.action[lang]} />
        ))}
      </div>
    </div>
  );
}
