import { formatVND, formatMultiplier } from '../utils/calculations';
import Badge from '../components/ui/Badge';
import { FileText, TrendingUp, AlertTriangle, Target, Zap, TrendingDown, ArrowRight, CheckCircle } from 'lucide-react';
import { useLanguage } from '../i18n/context';
import { useLocalizedDemoData } from '../data/useLocalizedDemoData';
import { demoForecastScenarios } from '../data/demoData';
import { NavLink } from 'react-router-dom';

export default function CEOReport() {
  const { t } = useLanguage();
  const { executiveKPIs: kpis, monthlyTrends, bottlenecks, actions } = useLocalizedDemoData();
  const latest = monthlyTrends[2];
  const criticalIssues = bottlenecks.filter(b => b.severity === 'critical');
  const immediateActions = actions.filter(a => a.horizon === '7-days');

  // Compute deltas for forecast table
  const baseGMV = demoForecastScenarios[0].gmvM;
  const baseMargin = demoForecastScenarios[0].marginM;

  // Key metrics strip (localized labels)
  const metrics = [
    { label: t('executive.totalGMV'),    value: `${formatVND(kpis.totalGMV)}đ`,                        change: '+25.6%', pos: true },
    { label: t('ceo.kpiSpend'),           value: `${formatVND(kpis.totalAdSpend)}đ`,                    change: '+13.2%', pos: false },
    { label: 'ROAS',                      value: formatMultiplier(kpis.overallROAS),                    change: '+6.8%',  pos: true },
    { label: t('executive.totalOrders'), value: kpis.totalOrders.toLocaleString(),                     change: '+24.2%', pos: true },
    { label: t('executive.contribProfit'), value: `${formatVND(kpis.estimatedContributionProfit)}đ`,   change: '+28.9%', pos: true },
  ];

  return (
    <div className="space-y-6 page-enter">

      {/* ── REPORT HEADER ────────────────────────────────────────────────── */}
      <div className="bg-gray-950 rounded-2xl p-8 border border-gray-800">
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FileText size={14} className="text-indigo-400" />
              <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest">{t('ceo.confidential')}</span>
              <span className="text-gray-700 text-xs">·</span>
              <span className="text-gray-600 text-xs font-medium">{t('ceo.reportDate')}</span>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight leading-tight">{t('ceo.title')}</h1>
            <p className="text-gray-500 mt-2 text-sm">{t('ceo.subtitle')}</p>
          </div>

          {/* Health Score Block */}
          <div className="text-right">
            <p className="text-gray-600 text-xs mb-1.5 uppercase tracking-wide">{t('ceoContent.businessHealth')}</p>
            <div className="flex items-center gap-3 justify-end">
              <div className="text-right">
                <span className="text-5xl font-black text-amber-400 font-data tracking-tight">{kpis.healthScoreValue}</span>
                <span className="text-gray-600 text-lg ml-1">/100</span>
              </div>
              <div className="bg-amber-900/40 border border-amber-700/50 rounded-xl px-4 py-3 text-center">
                <p className="text-amber-400 font-black text-base">{t('status.watch')}</p>
                <p className="text-gray-600 text-xs mt-0.5">{t('ceo.needsMonitoring')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Key metrics strip */}
        <div className="grid grid-cols-5 gap-4 pt-6 border-t border-gray-800">
          {metrics.map(k => (
            <div key={k.label}>
              <p className="text-gray-600 text-xs mb-1.5">{k.label}</p>
              <p className="text-white text-xl font-black font-data tracking-tight">{k.value}</p>
              <p className={`text-xs font-bold mt-1 ${k.pos ? 'text-emerald-400' : 'text-gray-500'}`}>
                {k.change} MoM
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── COST OF INACTION ─────────────────────────────────────────────── */}
      <div className="bg-amber-950/60 border border-amber-700/60 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-900/60 border border-amber-700/50 flex items-center justify-center shrink-0">
            <TrendingDown size={18} className="text-amber-400" />
          </div>
          <div className="flex-1">
            <p className="text-amber-300 font-bold text-sm uppercase tracking-wide mb-1">{t('ceoContent.costInactionTitle')}</p>
            <p className="text-amber-200/60 text-xs mb-4">{t('ceo.inactionContext')}</p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="flex items-start gap-2">
                <span className="text-red-400 text-sm shrink-0 mt-0.5">✗</span>
                <p className="text-amber-100 text-sm">{t('ceoContent.costInactionLine1')}</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-red-400 text-sm shrink-0 mt-0.5">✗</span>
                <p className="text-amber-100 text-sm">{t('ceoContent.costInactionLine2')}</p>
              </div>
            </div>
            <div className="bg-amber-900/40 border border-amber-700/40 rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="text-amber-300 font-black text-xl">{t('ceoContent.costInactionTotal')}</p>
                <p className="text-amber-500 text-xs mt-0.5">{t('ceo.inactionRecovery')}</p>
              </div>
              <NavLink to="/action-plan"
                className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-amber-950 text-xs font-black px-4 py-2 rounded-lg transition-colors">
                {t('ceo.viewPlan')} <ArrowRight size={12} />
              </NavLink>
            </div>
          </div>
        </div>
      </div>

      {/* ── CURRENT STATE ────────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-gray-200 p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center">
            <TrendingUp size={14} className="text-indigo-600" />
          </div>
          <h2 className="font-black text-gray-900 text-base">{t('ceo.currentState')}</h2>
        </div>
        <div className="grid grid-cols-3 gap-8">
          {/* Financial */}
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{t('ceo.financial')}</p>
            <div className="space-y-4">
              {[
                { label: t('ceo.monthlyGMV'),          value: `${formatVND(latest.gmv)}đ`,                note: t('ceoContent.noteOct51') },
                { label: t('ceo.monthlySpend'),         value: `${formatVND(latest.spend)}đ`,              note: t('ceoContent.noteBlendedROAS') },
                { label: t('executive.contribProfit'),  value: `${formatVND(latest.contributionMargin)}đ`, note: `${((latest.contributionMargin / latest.gmv) * 100).toFixed(1)}% ${t('ceo.marginNote')}` },
                { label: t('executive.avgCPA'),         value: `${formatVND(latest.cpa)}đ`,                note: t('ceoContent.noteMoct') },
              ].map((r, i) => (
                <div key={i} className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">{r.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{r.note}</p>
                  </div>
                  <p className="text-sm font-black text-gray-900 font-data shrink-0 ml-4">{r.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Channel Mix */}
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{t('ceo.channelMix')}</p>
            <div className="space-y-3">
              {[
                { channel: t('gmv.channels.paidAds'),    pct: 52.6, note: t('ceoContent.chPaidHigh'),   risk: true },
                { channel: t('gmv.channels.affiliate'),  pct: 19.6, note: t('ceoContent.chAffGrow'),    risk: false },
                { channel: t('gmv.channels.livestream'), pct: 12.2, note: t('ceoContent.chLiveGrow'),   risk: false },
                { channel: t('gmv.channels.organic'),    pct: 6.9,  note: t('ceoContent.chOrgLow'),     risk: true },
                { channel: t('gmv.channels.returning'),  pct: 6.3,  note: t('ceoContent.chReturnLow'), risk: true },
              ].map(c => (
                <div key={c.channel}>
                  <div className="flex justify-between mb-1">
                    <p className="text-xs text-gray-700 font-medium">{c.channel}</p>
                    <p className={`text-xs font-black ${c.risk ? 'text-red-600' : 'text-emerald-600'}`}>{c.pct}%</p>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${c.risk ? 'bg-red-400' : 'bg-emerald-400'}`}
                      style={{ width: `${Math.min(100, c.pct * 1.6)}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{c.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio */}
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{t('ceo.portfolio')}</p>
            <div className="space-y-2">
              {[
                { labelKey: 'ceo.hero',       count: '3', color: 'text-emerald-700', bg: 'bg-emerald-50 border border-emerald-100', note: 'Serum, Lip Gloss, Toner Set' },
                { labelKey: 'ceo.growing',    count: '3', color: 'text-blue-700',    bg: 'bg-blue-50 border border-blue-100',    note: 'Sunscreen, Night Cream, Starter Kit' },
                { labelKey: 'ceo.borderline', count: '2', color: 'text-amber-700',   bg: 'bg-amber-50 border border-amber-100',   note: 'Mask, Spot Treatment' },
                { labelKey: 'ceo.nonViable',  count: '1', color: 'text-red-700',     bg: 'bg-red-50 border border-red-100',       note: t('ceo.nonViableNote') },
                { labelKey: 'ceo.inTesting',  count: '1', color: 'text-gray-600',    bg: 'bg-gray-50 border border-gray-100',    note: 'Micellar Water' },
              ].map(c => (
                <div key={c.labelKey} className={`flex items-center gap-3 p-2.5 rounded-xl ${c.bg}`}>
                  <span className={`text-xl font-black tabular-nums ${c.color}`}>{c.count}</span>
                  <div>
                    <p className={`text-xs font-bold ${c.color}`}>{t(c.labelKey)}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{c.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── CRITICAL RISKS ───────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-red-200 p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div className="flex items-center gap-2 mb-5">
          <div className="w-7 h-7 rounded-lg bg-red-100 flex items-center justify-center">
            <AlertTriangle size={14} className="text-red-600" />
          </div>
          <h2 className="font-black text-red-900 text-base">{t('ceo.critRisks')}</h2>
          <Badge variant="danger">{criticalIssues.length} {t('ceo.critCount')}</Badge>
        </div>
        <div className="space-y-4">
          {criticalIssues.map((b, i) => (
            <div key={b.id} className="flex gap-4 pb-4 border-b border-red-50 last:border-0 last:pb-0">
              <div className="w-8 h-8 rounded-xl bg-red-100 border border-red-200 flex items-center justify-center text-red-700 font-black text-sm shrink-0">
                {i + 1}
              </div>
              <div className="flex-1">
                <p className="font-black text-gray-900 text-sm">{b.title}</p>
                <p className="text-sm text-gray-600 mt-1 leading-relaxed">{b.whyItMatters}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs font-bold text-red-700 bg-red-50 border border-red-100 px-2 py-0.5 rounded-full">
                    {t('ceoContent.riskPrefix')}{b.businessRisk}
                  </span>
                  {b.costPerWeek && (
                    <span className="text-xs text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full">
                      {t('ceo.costPrefix')}{formatVND(b.costPerWeek)}{t('ceo.costPerWeek')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SCALE OPPORTUNITIES ──────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-emerald-200 p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div className="flex items-center gap-2 mb-5">
          <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center">
            <Target size={14} className="text-emerald-600" />
          </div>
          <h2 className="font-black text-emerald-900 text-base">{t('ceo.opportunities')}</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {kpis.topOpportunities.map((opp, i) => (
            <div key={i} className="flex gap-3 bg-emerald-50 border border-emerald-100 rounded-xl p-4">
              <div className="w-6 h-6 rounded-full bg-emerald-200 flex items-center justify-center text-emerald-800 font-black text-xs shrink-0 mt-0.5">
                {i + 1}
              </div>
              <p className="text-sm text-gray-700 leading-snug">{opp}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── IMMEDIATE ACTION PLAN (7-DAY) ────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-gray-200 p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center">
              <Zap size={14} className="text-indigo-600" />
            </div>
            <h2 className="font-black text-gray-900 text-base">{t('ceo.immediate')}</h2>
          </div>
          <span className="text-xs text-gray-400 bg-gray-50 border border-gray-100 px-3 py-1 rounded-full font-medium">
            {t('ceo.immediateImpact')}
          </span>
        </div>
        <div className="space-y-4">
          {immediateActions.sort((a, b) => {
            const order = { critical: 0, high: 1, medium: 2, low: 3 };
            return order[a.priority] - order[b.priority];
          }).map((action, i) => (
            <div key={action.id} className={`flex gap-4 items-start p-4 rounded-xl border ${
              action.priority === 'critical'
                ? 'bg-red-50 border-red-100'
                : 'bg-gray-50 border-gray-100'
            }`}>
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                action.priority === 'critical' ? 'bg-red-200 text-red-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <p className="font-black text-gray-900 text-sm leading-tight">{action.title}</p>
                  <Badge variant={action.priority === 'critical' ? 'danger' : 'warning'} size="sm">
                    {action.priority.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{action.description}</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <CheckCircle size={11} className="text-emerald-500 shrink-0" />
                  <p className="text-xs text-emerald-700 font-semibold">{action.expectedImpact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 3-SCENARIO FORECAST ──────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-gray-200 p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div className="mb-5">
          <h2 className="font-black text-gray-900 text-base">{t('ceoContent.forecastTitle')}</h2>
          <p className="text-xs text-gray-400 mt-1">{t('ceoContent.forecastSubtitle')}</p>
        </div>
        <div className="overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left text-xs font-bold text-gray-400 uppercase tracking-widest px-5 py-3">{t('ceoContent.forecastColScenario')}</th>
                <th className="text-right text-xs font-bold text-gray-400 uppercase tracking-widest px-4 py-3">GMV</th>
                <th className="text-right text-xs font-bold text-gray-400 uppercase tracking-widest px-4 py-3">{t('ceoContent.forecastColVsBaseline')}</th>
                <th className="text-right text-xs font-bold text-gray-400 uppercase tracking-widest px-4 py-3">{t('ceoContent.forecastColMarginShort')}</th>
                <th className="text-right text-xs font-bold text-gray-400 uppercase tracking-widest px-4 py-3">{t('ceoContent.forecastColVsBaseline')}</th>
                <th className="text-right text-xs font-bold text-gray-400 uppercase tracking-widest px-4 py-3">ROAS</th>
              </tr>
            </thead>
            <tbody>
              {demoForecastScenarios.map((scenario, i) => {
                const isDoNothing = scenario.id === 'do-nothing';
                const isBest = scenario.id === 'thirty-day';
                const label = i === 0 ? t('ceoContent.forecastLabelDoNothing')
                  : i === 1 ? t('ceoContent.forecastLabel7Day')
                  : t('ceoContent.forecastLabel30Day');
                const gmvDelta = scenario.gmvM - baseGMV;
                const marginDelta = scenario.marginM - baseMargin;
                return (
                  <tr key={scenario.id} className={`border-b border-gray-100 last:border-0 ${
                    isBest ? 'bg-emerald-50' : isDoNothing ? 'bg-red-50/50' : 'bg-amber-50/30'
                  }`}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${
                          isDoNothing ? 'bg-red-400' : isBest ? 'bg-emerald-500' : 'bg-amber-400'
                        }`} />
                        <span className={`font-black text-sm ${
                          isDoNothing ? 'text-red-800' : isBest ? 'text-emerald-800' : 'text-amber-800'
                        }`}>{label}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right font-black text-sm text-gray-900 font-data">
                      {scenario.gmvM}M đ
                    </td>
                    <td className="px-4 py-4 text-right">
                      {isDoNothing ? (
                        <span className="text-xs text-gray-400 font-medium">—</span>
                      ) : (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                          +{gmvDelta}M
                        </span>
                      )}
                    </td>
                    <td className={`px-4 py-4 text-right font-black text-sm font-data ${
                      isDoNothing ? 'text-red-600' : isBest ? 'text-emerald-700' : 'text-amber-700'
                    }`}>
                      {scenario.marginM}M đ
                    </td>
                    <td className="px-4 py-4 text-right">
                      {isDoNothing ? (
                        <span className="text-xs text-gray-400 font-medium">—</span>
                      ) : (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                          +{marginDelta}M
                        </span>
                      )}
                    </td>
                    <td className={`px-4 py-4 text-right font-black text-sm font-data ${
                      isDoNothing ? 'text-gray-500' : 'text-emerald-600'
                    }`}>
                      {scenario.roas}x
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-400 mt-3 text-right">
          {t('ceo.forecastNote')}
        </p>
      </div>

      {/* ── DECISION SUMMARY ─────────────────────────────────────────────── */}
      <div className="bg-gray-950 rounded-2xl p-8 border border-gray-800">
        <div className="flex items-center gap-3 mb-6">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{t('ceo.decision')}</p>
          <div className="flex-1 h-px bg-gray-800" />
        </div>
        <div className="grid grid-cols-3 gap-6">
          {/* Stop Now */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-5 rounded-full bg-red-500" />
              <p className="text-red-400 text-xs font-bold uppercase tracking-wide">{t('ceo.stopNow')}</p>
            </div>
            <ul className="space-y-3">
              {[
                { text: t('ceoContent.stopItem1'), detail: t('ceoContent.stopItem1Detail') },
                { text: t('ceoContent.stopItem2'), detail: t('ceoContent.stopItem2Detail') },
                { text: t('ceoContent.stopItem3'), detail: null },
                { text: t('ceoContent.stopItem4'), detail: null },
              ].map((item, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-300">
                  <span className="text-red-400 shrink-0 mt-0.5 font-bold">✗</span>
                  <div>
                    <span className="leading-snug">{item.text}</span>
                    {item.detail && <p className="text-xs text-red-400/70 mt-0.5">{item.detail}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Fix in 30 days */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-5 rounded-full bg-amber-500" />
              <p className="text-amber-400 text-xs font-bold uppercase tracking-wide">{t('ceo.fix30')}</p>
            </div>
            <ul className="space-y-3">
              {[
                { text: t('ceoContent.fix1'), detail: t('ceoContent.fix1Detail') },
                { text: t('ceoContent.fix2'), detail: t('ceoContent.fix2Detail') },
                { text: t('ceoContent.fix3'), detail: t('ceoContent.fix3Detail') },
                { text: t('ceoContent.fix4'), detail: t('ceoContent.fix4Detail') },
              ].map((item, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-300">
                  <span className="text-amber-400 shrink-0 mt-0.5 font-bold">→</span>
                  <div>
                    <span className="leading-snug">{item.text}</span>
                    <p className="text-xs text-amber-400/70 mt-0.5">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Scale Now */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-5 rounded-full bg-emerald-500" />
              <p className="text-emerald-400 text-xs font-bold uppercase tracking-wide">{t('ceo.scaleNow')}</p>
            </div>
            <ul className="space-y-3">
              {[
                { text: t('ceoContent.scale1'), detail: t('ceoContent.scale1Detail') },
                { text: t('ceoContent.scale2'), detail: t('ceoContent.scale2Detail') },
                { text: t('ceoContent.scale3'), detail: null },
                { text: t('ceoContent.scale4'), detail: null },
              ].map((item, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-300">
                  <span className="text-emerald-400 shrink-0 mt-0.5 font-bold">↑</span>
                  <div>
                    <span className="leading-snug">{item.text}</span>
                    {item.detail && <p className="text-xs text-emerald-400/70 mt-0.5">{item.detail}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-8 pt-6 border-t border-gray-800">
          <div className="flex items-start gap-4">
            <div className="w-1 h-full rounded-full bg-indigo-500 shrink-0 self-stretch" style={{ minHeight: 40 }} />
            <p className="text-gray-300 text-sm leading-relaxed">
              <span className="text-white font-black">{t('ceo.bottomLine')}</span>{' '}
              {t('ceoContent.bottomLineText')}
            </p>
          </div>
          <div className="flex items-center gap-3 mt-5">
            <NavLink to="/action-plan"
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-colors">
              {t('ceo.viewActionPlan')} <ArrowRight size={13} />
            </NavLink>
            <NavLink to="/diagnostic"
              className="flex items-center gap-2 border border-gray-700 text-gray-400 hover:text-gray-200 hover:border-gray-600 text-xs font-bold px-5 py-2.5 rounded-xl transition-colors">
              {t('ceo.viewDiagnostic')} <ArrowRight size={13} />
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}
