import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import KPICard from '../components/ui/KPICard';
import InsightCard from '../components/ui/InsightCard';
import HealthScore from '../components/ui/HealthScore';
import SectionHeader from '../components/ui/SectionHeader';
import Badge from '../components/ui/Badge';
import { formatVND, formatPct, formatMultiplier } from '../utils/calculations';
import { AlertCircle, Lightbulb, ArrowRight, TrendingUp, TrendingDown, Zap } from 'lucide-react';
import { useLanguage } from '../i18n/context';
import { useLocalizedDemoData } from '../data/useLocalizedDemoData';
import { NavLink } from 'react-router-dom';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-xl" style={{ minWidth: 180 }}>
        <p className="font-bold text-xs text-gray-700 mb-2 uppercase tracking-wide">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} className="text-xs flex justify-between gap-4 py-0.5" style={{ color: p.color }}>
            <span className="text-gray-500">{p.name}</span>
            <span className="font-bold">
              {p.name.includes('GMV') || p.name.includes('Spend') || p.name.includes('Margin')
                || p.name.includes('Profit') || p.name.includes('Nhuận') || p.name.includes('利润')
                ? `${formatVND(p.value)}đ`
                : p.name === 'ROAS' ? `${p.value.toFixed(2)}x`
                : p.value.toLocaleString()}
            </span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Narrative flow step indicator
function NarrativeFlow() {
  const { t } = useLanguage();
  const steps = [
    { label: t('executiveContent.flowOverview'),   path: '/' },
    { label: t('executiveContent.flowDiagnostic'), path: '/diagnostic' },
    { label: t('executiveContent.flowPlan'),       path: '/action-plan' },
    { label: t('executiveContent.flowCEO'),        path: '/ceo-report' },
  ];
  return (
    <div className="flex items-center gap-2">
      {steps.map((step, i) => (
        <div key={step.path} className="flex items-center gap-2">
          <NavLink
            to={step.path}
            end={step.path === '/'}
            className={({ isActive }) =>
              `text-xs font-semibold px-3 py-1.5 rounded-full transition-all ${
                isActive
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-white/50 hover:text-white/80'
              }`
            }
          >
            <span className="mr-1.5 opacity-60">{i + 1}</span>{step.label}
          </NavLink>
          {i < steps.length - 1 && (
            <ArrowRight size={12} className="text-white/20 shrink-0" />
          )}
        </div>
      ))}
    </div>
  );
}

export default function ExecutiveOverview() {
  const { t } = useLanguage();
  const { executiveKPIs: kpis, monthlyTrends: trends } = useLocalizedDemoData();

  const gmvGrowthMoM = ((trends[2].gmv - trends[1].gmv) / trends[1].gmv) * 100;
  const marginGrowthMoM = ((trends[2].contributionMargin - trends[1].contributionMargin) / trends[1].contributionMargin) * 100;
  const spendGrowthMoM = ((trends[2].spend - trends[1].spend) / trends[1].spend) * 100;

  return (
    <div className="space-y-6 page-enter">

      {/* ── SITUATION BRIEF ─────────────────────────────────────────────── */}
      <div className="narrative-banner rounded-2xl p-6">
        {/* Top row: title + nav flow */}
        <div className="flex items-start justify-between gap-6 mb-5">
          <div>
            <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">
              {t('executiveContent.briefSub')}
            </p>
            <h2 className="text-white text-xl font-black tracking-tight leading-tight">
              {t('executiveContent.briefHeadline')}
            </h2>
          </div>
          <NarrativeFlow />
        </div>

        {/* 3 key facts */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={14} className="text-emerald-400" />
              <span className="text-emerald-400 text-xs font-bold uppercase tracking-wide">{t('executiveContent.growthLabel')}</span>
            </div>
            <p className="text-white font-black text-2xl font-data">+25.6%</p>
            <p className="text-gray-400 text-xs mt-1">{t('executiveContent.growthDetail')}</p>
          </div>
          <div className="bg-white/5 border border-amber-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle size={14} className="text-amber-400" />
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wide">{t('executive.primaryRisk')}</span>
            </div>
            <p className="text-white font-black text-2xl font-data">52.6%</p>
            <p className="text-gray-400 text-xs mt-1">{t('executiveContent.riskDetail')}</p>
          </div>
          <div className="bg-white/5 border border-red-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={14} className="text-red-400" />
              <span className="text-red-400 text-xs font-bold uppercase tracking-wide">{t('executiveContent.oppLabel')}</span>
            </div>
            <p className="text-white font-black text-2xl font-data">+106M</p>
            <p className="text-gray-400 text-xs mt-1">{t('executiveContent.oppDetail')}</p>
          </div>
        </div>

        {/* Bottom: single-sentence verdict */}
        <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-3">
          <span className="text-gray-500 text-xs">►</span>
          <p className="text-gray-300 text-sm leading-relaxed">
            <span className="text-white font-semibold">{t('executiveContent.verdictBold')}</span>
            {t('executiveContent.verdictRest')}
          </p>
          <NavLink to="/action-plan"
            className="shrink-0 text-xs font-bold text-indigo-300 hover:text-white flex items-center gap-1 transition-colors">
            {t('executiveContent.viewPlan')} <ArrowRight size={11} />
          </NavLink>
        </div>
      </div>

      {/* ── HEALTH SCORE + KPI GRID ──────────────────────────────────────── */}
      <div>
        <SectionHeader
          title={t('executive.title')}
          subtitle={t('executive.subtitle')}
        />
        <div className="grid grid-cols-5 gap-4">
          <div className="col-span-1">
            <HealthScore score={kpis.healthScoreValue} label={kpis.healthScore} large />
          </div>
          <div className="col-span-4 grid grid-cols-4 gap-4">
            <KPICard
              label={t('executive.totalGMV')}
              value={`${formatVND(kpis.totalGMV)} VND`}
              subValue={t('executive.subGMV')}
              trend={gmvGrowthMoM}
              trendLabel="vs T11"
              status="positive"
            />
            <KPICard
              label={t('executive.totalSpend')}
              value={`${formatVND(kpis.totalAdSpend)} VND`}
              subValue={t('executive.subGMV')}
              trend={spendGrowthMoM}
              trendLabel="vs T11"
              status="neutral"
            />
            <KPICard
              label={t('executive.overallROAS')}
              value={formatMultiplier(kpis.overallROAS)}
              subValue={t('executive.subROAS')}
              trend={6.8}
              trendLabel="vs T11"
              status="positive"
              tooltip="Revenue generated per VND of ad spend. Target: 4x+ for beauty category."
            />
            <KPICard
              label={t('executive.blendedMER')}
              value={formatMultiplier(kpis.overallMER)}
              subValue={t('executive.subMER')}
              status="positive"
              tooltip="Marketing Efficiency Ratio: total revenue ÷ total marketing investment. Healthy >4x."
            />
            <KPICard
              label={t('executive.totalOrders')}
              value={kpis.totalOrders.toLocaleString()}
              subValue={t('executive.subGMV')}
              trend={24.2}
              trendLabel="vs T10"
              status="positive"
            />
            <KPICard
              label={t('executive.avgAOV')}
              value={`${formatVND(kpis.overallAOV)} VND`}
              subValue={t('executive.subAOV')}
              status="neutral"
            />
            <KPICard
              label={t('executive.avgCPA')}
              value={`${formatVND(kpis.averageCPA)} VND`}
              subValue={t('executive.subCPA')}
              trend={-8.0}
              trendLabel="vs T10"
              status="warning"
              tooltip="CPA trending up +8% vs Oct. Creative fatigue is beginning — act before it spikes."
            />
            <KPICard
              label={t('executive.contribProfit')}
              value={`${formatVND(kpis.estimatedContributionProfit)} VND`}
              subValue={t('executive.subContrib')}
              trend={marginGrowthMoM}
              trendLabel="vs T11"
              status="positive"
            />
          </div>
        </div>
      </div>

      {/* ── CHANNEL HEALTH ROW ───────────────────────────────────────────── */}
      <div className="grid grid-cols-4 gap-4">
        <KPICard
          label={t('executive.refundRate')}
          value={formatPct(kpis.refundCancelRate * 100)}
          subValue={t('executive.subRefund')}
          status={kpis.refundCancelRate > 0.06 ? 'negative' : kpis.refundCancelRate > 0.04 ? 'warning' : 'positive'}
          tooltip="High refund rates compress net margins and increase return logistics cost."
        />
        <KPICard
          label={t('executive.paidShare')}
          value="52.6%"
          subValue={t('executive.subPaid')}
          status="warning"
          tooltip="Over 50% paid dependency creates fragility. One algorithm change = revenue cliff."
        />
        <KPICard
          label={t('executive.affiliateShare')}
          value="19.6%"
          subValue={t('executive.subAffiliate')}
          status="positive"
          tooltip="Fastest growing channel. Lower CPA than paid. Underinvested — big opportunity."
        />
        <KPICard
          label={t('executive.organicReturning')}
          value="13.2%"
          subValue={t('executive.subOrganic')}
          status="warning"
          tooltip="Combined organic + repeat purchase share. Industry avg 25%+. Major gap to close."
        />
      </div>

      {/* ── TREND CHARTS ─────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-5">
        {/* GMV vs Spend */}
        <div className="bg-white rounded-xl border border-gray-200 p-5"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-gray-800">{t('executiveContent.gmvChartTitle')}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{t('executiveContent.gmvChartSub')}</p>
            </div>
            <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs font-bold px-2 py-1 rounded-full">
              <TrendingUp size={11} />
              +25.6%
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={trends} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
              <defs>
                <linearGradient id="gmvGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v/1000000).toFixed(0)}M`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#6b7280' }} />
              <Area type="monotone" dataKey="gmv" name="GMV" stroke="#6366f1" fill="url(#gmvGrad)" strokeWidth={2.5} dot={{ r: 4, fill: '#6366f1', strokeWidth: 0 }} />
              <Area type="monotone" dataKey="spend" name="Spend" stroke="#f59e0b" fill="url(#spendGrad)" strokeWidth={2.5} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
          <InsightCard
            type="positive"
            title={t('executiveContent.insightGMVTitle')}
            body={t('executiveContent.insightGMVBody')}
            compact
          />
        </div>

        {/* ROAS + CPA Trend */}
        <div className="bg-white rounded-xl border border-gray-200 p-5"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-gray-800">{t('executiveContent.roasChartTitle')}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{t('executiveContent.roasChartSub')}</p>
            </div>
            <div className="flex items-center gap-1 bg-amber-50 text-amber-700 text-xs font-bold px-2 py-1 rounded-full">
              <AlertCircle size={11} />
              {t('executiveContent.cpaTrending')}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={trends} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="roas" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} domain={[0, 8]} />
              <YAxis yAxisId="cpa" orientation="right" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#6b7280' }} />
              <Line yAxisId="roas" type="monotone" dataKey="roas" name="ROAS" stroke="#10b981" strokeWidth={2.5} dot={{ r: 5, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
              <Line yAxisId="cpa" type="monotone" dataKey="cpa" name="CPA" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 5, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }} strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
          <InsightCard
            type="warning"
            title={t('executiveContent.insightCPATitle')}
            body={t('executiveContent.insightCPABody')}
            compact
          />
        </div>
      </div>

      {/* ── CONTRIBUTION MARGIN TREND ────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-gray-200 p-5"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-gray-800">{t('executiveContent.marginChartTitle')}</h3>
            <p className="text-xs text-gray-400 mt-0.5">{t('executiveContent.marginChartSub')}</p>
          </div>
          <div className="flex items-center gap-2">
            {trends.map((tr) => (
              <span key={tr.month} className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
                {tr.month}: <span className="font-black">{((tr.contributionMargin / tr.gmv) * 100).toFixed(1)}%</span>
              </span>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={trends} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
            <defs>
              <linearGradient id="marginGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v/1000000).toFixed(0)}M`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '11px', color: '#6b7280' }} />
            <Area type="monotone" dataKey="gmv" name="GMV" stroke="#6366f1" fill="none" strokeWidth={1.5} strokeDasharray="4 2" dot={false} />
            <Area type="monotone" dataKey="contributionMargin" name={t('executive.contribProfit')} stroke="#10b981" fill="url(#marginGrad)" strokeWidth={2.5} dot={{ r: 5, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* ── RISKS & OPPORTUNITIES ────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-5">
        {/* Risk Flags */}
        <div className="bg-white rounded-xl border border-gray-200 p-5"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-red-100 flex items-center justify-center">
                <AlertCircle size={13} className="text-red-600" />
              </div>
              <h3 className="text-sm font-bold text-gray-800">{t('executive.risksTitle')}</h3>
            </div>
            <Badge variant="danger">{kpis.topRisks.length} {t('executiveContent.riskWatching')}</Badge>
          </div>
          <div className="space-y-3">
            {kpis.topRisks.map((risk, i) => (
              <div key={i} className="flex gap-3 items-start pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="w-5 h-5 rounded-full bg-red-100 text-red-700 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <p className="text-sm text-gray-700 leading-snug">{risk}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <NavLink to="/diagnostic"
              className="flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 transition-colors">
              {t('executiveContent.viewDiagnostic')} <ArrowRight size={12} />
            </NavLink>
          </div>
        </div>

        {/* Opportunities */}
        <div className="bg-white rounded-xl border border-gray-200 p-5"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-emerald-100 flex items-center justify-center">
                <Lightbulb size={13} className="text-emerald-600" />
              </div>
              <h3 className="text-sm font-bold text-gray-800">{t('executive.opportunitiesTitle')}</h3>
            </div>
            <Badge variant="success">{kpis.topOpportunities.length} {t('executiveContent.oppIdentified')}</Badge>
          </div>
          <div className="space-y-3">
            {kpis.topOpportunities.map((opp, i) => (
              <div key={i} className="flex gap-3 items-start pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <p className="text-sm text-gray-700 leading-snug">{opp}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <NavLink to="/action-plan"
              className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors">
              {t('executiveContent.viewActionPlan')} <ArrowRight size={12} />
            </NavLink>
          </div>
        </div>
      </div>

      {/* ── STRATEGIC INTERPRETATION ─────────────────────────────────────── */}
      <div className="bg-gray-950 rounded-2xl p-7 border border-gray-800">
        <div className="flex items-center gap-2 mb-5">
          <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">{t('executiveContent.strategicAssessment')}</span>
          <div className="flex-1 h-px bg-gray-800" />
        </div>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-5 rounded-full bg-indigo-500" />
              <p className="text-indigo-400 text-xs font-bold uppercase tracking-wide">{t('executiveContent.interpCurrentLabel')}</p>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">{t('executiveContent.interpCurrentBody')}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-5 rounded-full bg-amber-500" />
              <p className="text-amber-400 text-xs font-bold uppercase tracking-wide">{t('executiveContent.interpRiskLabel')}</p>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">{t('executiveContent.interpRiskBody')}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-5 rounded-full bg-emerald-500" />
              <p className="text-emerald-400 text-xs font-bold uppercase tracking-wide">{t('executiveContent.interpPriorityLabel')}</p>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">{t('executiveContent.interpPriorityBody')}</p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-6 pt-5 border-t border-gray-800 flex items-center justify-between">
          <p className="text-gray-500 text-xs">
            {t('executiveContent.dataFootnote')}
          </p>
          <div className="flex items-center gap-3">
            <NavLink to="/diagnostic"
              className="flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors">
              {t('executiveContent.diagBottlenecks')} <ArrowRight size={11} />
            </NavLink>
            <NavLink to="/ceo-report"
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors">
              {t('executiveContent.viewCEOReport')} <ArrowRight size={12} />
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}
