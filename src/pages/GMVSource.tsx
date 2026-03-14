import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { demoGMVSources } from '../data/demoData';
import SectionHeader from '../components/ui/SectionHeader';
import InsightCard from '../components/ui/InsightCard';
import Badge from '../components/ui/Badge';
import { formatVND, formatPct } from '../utils/calculations';
import { useLanguage } from '../i18n/context';

const CHANNEL_COLORS = {
  paidAds: '#6366f1',
  affiliate: '#10b981',
  livestream: '#f59e0b',
  organic: '#06b6d4',
  returningCustomers: '#8b5cf6',
  other: '#6b7280',
};

type ChannelKey = keyof typeof CHANNEL_COLORS;

export default function GMVSource() {
  const { t } = useLanguage();

  const CHANNEL_LABELS: Record<ChannelKey, string> = {
    paidAds: t('gmv.channels.paidAds'),
    affiliate: t('gmv.channels.affiliate'),
    livestream: t('gmv.channels.livestream'),
    organic: t('gmv.channels.organic'),
    returningCustomers: t('gmv.channels.returning'),
    other: t('gmv.channels.other'),
  };

  const latest = demoGMVSources[2];
  const totalGMV = (Object.keys(CHANNEL_LABELS) as ChannelKey[])
    .reduce((sum, k) => sum + latest[k], 0);

  const pieData = (Object.keys(CHANNEL_LABELS) as ChannelKey[]).map(key => ({
    name: CHANNEL_LABELS[key],
    value: latest[key],
    pct: (latest[key] / totalGMV) * 100,
    color: CHANNEL_COLORS[key],
  }));

  const trendData = demoGMVSources.map(entry => ({
    month: entry.month,
    [t('gmv.channels.paidAds')]: Math.round(entry.paidAds / 1_000_000),
    [t('gmv.channels.affiliate')]: Math.round(entry.affiliate / 1_000_000),
    [t('gmv.channels.livestream')]: Math.round(entry.livestream / 1_000_000),
    [t('gmv.channels.organic')]: Math.round(entry.organic / 1_000_000),
    [t('gmv.channels.returning')]: Math.round(entry.returningCustomers / 1_000_000),
    [t('gmv.channels.other')]: Math.round(entry.other / 1_000_000),
    total: (Object.keys(CHANNEL_COLORS) as ChannelKey[]).reduce((s, k) => s + entry[k], 0),
  }));

  const getDependencyRisk = (pct: number) => {
    if (pct > 50) return 'high';
    if (pct > 30) return 'medium';
    return 'low';
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        title={t('gmv.title')}
        subtitle={t('gmv.subtitle')}
      />

      {/* Channel Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        {(Object.keys(CHANNEL_LABELS) as ChannelKey[]).map(key => {
          const pct = (latest[key] / totalGMV) * 100;
          const risk = getDependencyRisk(pct);
          const mom = demoGMVSources.length > 1
            ? ((latest[key] - demoGMVSources[1][key]) / demoGMVSources[1][key]) * 100
            : 0;

          return (
            <div key={key} className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: CHANNEL_COLORS[key] }} />
                  <p className="text-xs font-semibold text-gray-600">{CHANNEL_LABELS[key]}</p>
                </div>
                {risk === 'high' && <Badge variant="danger" size="sm" dot>{t('gmv.risk.high')}</Badge>}
                {risk === 'medium' && <Badge variant="warning" size="sm">{t('gmv.risk.medium')}</Badge>}
                {risk === 'low' && <Badge variant="success" size="sm">{t('gmv.risk.low')}</Badge>}
              </div>
              <p className="text-xl font-bold text-gray-900">{formatVND(latest[key])} VND</p>
              <p className="text-2xl font-black mt-0.5" style={{ color: CHANNEL_COLORS[key] }}>
                {formatPct(pct)}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <span className={`text-xs font-medium ${mom > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                  {mom > 0 ? '+' : ''}{mom.toFixed(1)}% {t('gmv.momLabel')}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-gray-800 text-sm mb-4">{t('gmv.pieTitle')}</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip formatter={(v: number) => [`${formatVND(v)} VND`, '']} />
              <Legend formatter={(value) => <span style={{ fontSize: '11px', color: '#374151' }}>{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 text-center">
            <p className="text-xs text-gray-400">{t('gmv.pieNote')}</p>
          </div>
        </div>

        {/* Stacked Bar Trend */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-gray-800 text-sm mb-4">{t('gmv.trendTitle')}</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={trendData} margin={{ top: 5, right: 10, left: 5, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} tickFormatter={(v) => `${v}M`} />
              <Tooltip formatter={(v: number) => [`${v}M VND`]} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              {(Object.keys(CHANNEL_LABELS) as ChannelKey[]).map((key, i) => (
                <Bar
                  key={key}
                  dataKey={CHANNEL_LABELS[key]}
                  stackId="a"
                  fill={Object.values(CHANNEL_COLORS)[i]}
                  radius={i === 5 ? [4, 4, 0, 0] : [0, 0, 0, 0]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Channel Comparison Table */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-800 text-sm">{t('gmv.tableTitle')}</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              {[
                t('gmv.colChannel'), t('gmv.colGMV'), t('gmv.colShare'),
                t('gmv.colMoM'), t('gmv.colMargin'), t('gmv.colCPA'),
                t('gmv.colScale'), t('gmv.colRisk'),
              ].map(h => (
                <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { channel: t('gmv.channels.paidAds'), gmv: 398000000, share: 52.6, mom: 16.4, margin: '22–28%', cpaLevel: t('gmvContent.cpaVariable'), scale: t('gmv.scaleMedium'), risk: t('gmvContent.riskHighConc') },
              { channel: t('gmv.channels.affiliate'), gmv: 148000000, share: 19.6, mom: 18.4, margin: '28–34%', cpaLevel: t('gmvContent.cpaFixed'), scale: t('gmv.scaleHigh'), risk: t('gmvContent.riskCommission') },
              { channel: t('gmv.channels.livestream'), gmv: 92000000, share: 12.2, mom: 35.3, margin: '30–36%', cpaLevel: t('gmvContent.cpaLow'), scale: t('gmv.scaleHigh'), risk: t('gmvContent.riskTalent') },
              { channel: t('gmv.channels.organic'), gmv: 52000000, share: 6.9, mom: 26.8, margin: '45–52%', cpaLevel: t('gmvContent.cpaZero'), scale: t('gmv.scaleHigh'), risk: t('gmvContent.riskVolume') },
              { channel: t('gmv.channels.returning'), gmv: 48000000, share: 6.3, mom: 37.1, margin: '40–48%', cpaLevel: t('gmvContent.cpaNearZero'), scale: t('gmv.scaleVeryHigh'), risk: t('gmvContent.riskUnderdeveloped') },
              { channel: t('gmv.channels.other'), gmv: 18000000, share: 2.4, mom: 20.0, margin: t('gmvContent.cpaUnknown'), cpaLevel: t('gmvContent.cpaUnknown'), scale: t('gmv.scaleLow'), risk: t('gmvContent.riskUntracked') },
            ].map((row) => (
              <tr key={row.channel} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="py-3 px-4 text-sm font-semibold text-gray-900">{row.channel}</td>
                <td className="py-3 px-4 text-sm text-gray-700 font-mono">{formatVND(row.gmv)}</td>
                <td className="py-3 px-4">
                  <span className={`text-sm font-bold ${row.share > 40 ? 'text-red-600' : row.share > 20 ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {row.share}%
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm font-medium text-emerald-600">+{row.mom}%</span>
                </td>
                <td className="py-3 px-4 text-sm text-gray-700">{row.margin}</td>
                <td className="py-3 px-4 text-sm text-gray-700">{row.cpaLevel}</td>
                <td className="py-3 px-4">
                  <Badge variant={row.scale === t('gmv.scaleVeryHigh') || row.scale === t('gmv.scaleHigh') ? 'success' : row.scale === t('gmv.scaleMedium') ? 'warning' : 'danger'} size="sm">
                    {row.scale}
                  </Badge>
                </td>
                <td className="py-3 px-4 text-xs text-gray-500">{row.risk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Insights */}
      <div className="space-y-3">
        <InsightCard
          type="critical"
          title={t('gmvContent.insightPaidTitle')}
          body={t('gmvContent.insightPaidBody')}
          action={t('gmvContent.insightPaidAction')}
        />
        <InsightCard
          type="warning"
          title={t('gmvContent.insightReturnTitle')}
          body={t('gmvContent.insightReturnBody')}
          action={t('gmvContent.insightReturnAction')}
        />
        <InsightCard
          type="positive"
          title={t('gmvContent.insightLiveTitle')}
          body={t('gmvContent.insightLiveBody')}
          action={t('gmvContent.insightLiveAction')}
        />
      </div>
    </div>
  );
}
