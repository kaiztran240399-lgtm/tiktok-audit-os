import { useLocation } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import clsx from 'clsx';
import { useLanguage, type Lang } from '../../i18n/context';

const routeKeys: Record<string, { titleKey: string; descKey: string; phase: 'analyze' | 'decide' | 'report' }> = {
  '/':                 { titleKey: 'nav.executiveOverview', descKey: 'headerDesc.executiveOverview', phase: 'analyze' },
  '/unit-economics':   { titleKey: 'nav.unitEconomics',     descKey: 'headerDesc.unitEconomics',     phase: 'analyze' },
  '/gmv-source':       { titleKey: 'nav.gmvSource',         descKey: 'headerDesc.gmvSource',         phase: 'analyze' },
  '/ads-performance':  { titleKey: 'nav.adsPerformance',    descKey: 'headerDesc.adsPerformance',     phase: 'analyze' },
  '/creative-audit':   { titleKey: 'nav.creativeAudit',     descKey: 'headerDesc.creativeAudit',      phase: 'analyze' },
  '/sku-scale':        { titleKey: 'nav.skuScale',          descKey: 'headerDesc.skuScale',           phase: 'analyze' },
  '/diagnostic':       { titleKey: 'nav.diagnostic',        descKey: 'headerDesc.diagnostic',         phase: 'decide' },
  '/action-plan':      { titleKey: 'nav.actionPlan',        descKey: 'headerDesc.actionPlan',         phase: 'decide' },
  '/ceo-report':       { titleKey: 'nav.ceoReport',         descKey: 'headerDesc.ceoReport',          phase: 'report' },
  '/audit-workflow':   { titleKey: 'nav.auditWorkflow',     descKey: 'headerDesc.auditWorkflow',      phase: 'report' },
};

const phaseConfig = {
  analyze: { label: 'ANALYZE', dot: 'bg-indigo-500', badge: 'bg-indigo-50 border-indigo-200 text-indigo-700' },
  decide:  { label: 'DECIDE',  dot: 'bg-amber-500',  badge: 'bg-amber-50 border-amber-200 text-amber-700' },
  report:  { label: 'REPORT',  dot: 'bg-emerald-500', badge: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
};

const langOptions: { value: Lang; label: string; flag: string }[] = [
  { value: 'vi', label: 'VI', flag: '🇻🇳' },
  { value: 'zh', label: 'ZH', flag: '🇨🇳' },
  { value: 'en', label: 'EN', flag: '🇬🇧' },
];

interface HeaderProps {
  isDemoMode: boolean;
}

export default function Header({ isDemoMode }: HeaderProps) {
  const location = useLocation();
  const { t, lang, setLang } = useLanguage();
  const keys = routeKeys[location.pathname] || routeKeys['/'];
  const phase = phaseConfig[keys.phase];

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center px-8 gap-6 sticky top-0 z-30">
      <div className="flex-1 min-w-0 flex items-center gap-3">
        <div className="min-w-0">
          <h1 className="text-sm font-bold text-gray-900 tracking-tight leading-none">{t(keys.titleKey)}</h1>
          <p className="text-xs text-gray-400 mt-0.5 truncate leading-snug">{t(keys.descKey)}</p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        {/* Phase indicator */}
        <div className={clsx(
          'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border tracking-wide',
          phase.badge
        )}>
          <span className={clsx('w-1.5 h-1.5 rounded-full', phase.dot)} />
          {phase.label}
        </div>

        {/* Demo badge */}
        {isDemoMode && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-900 text-gray-300 rounded-full text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            DEMO
          </div>
        )}

        {/* Period */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-full">
          <Calendar size={11} className="text-gray-400" />
          <span className="text-xs text-gray-500 font-medium">{t('period')}</span>
        </div>

        {/* Business health status */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 border border-amber-200 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          <span className="text-xs font-semibold text-amber-700">{t('status.watch')}</span>
        </div>

        {/* Language Switcher */}
        <div className="flex items-center gap-0.5 bg-gray-100 rounded-full p-0.5">
          {langOptions.map(opt => (
            <button
              key={opt.value}
              onClick={() => setLang(opt.value)}
              className={clsx(
                'flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-all',
                lang === opt.value
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-400 hover:text-gray-700'
              )}
            >
              <span>{opt.flag}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
