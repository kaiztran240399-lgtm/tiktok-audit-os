import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Calculator, PieChart, TrendingUp, Video,
  Package, AlertTriangle, ListChecks, FileText,
  GitBranch, Activity
} from 'lucide-react';
import clsx from 'clsx';
import { useLanguage } from '../../i18n/context';

const navPhases = [
  {
    phase: 'ANALYZE',
    color: 'text-indigo-400',
    items: [
      { path: '/',                labelKey: 'nav.executiveOverview', icon: LayoutDashboard, module: '01' },
      { path: '/unit-economics',  labelKey: 'nav.unitEconomics',     icon: Calculator,      module: '02' },
      { path: '/gmv-source',      labelKey: 'nav.gmvSource',         icon: PieChart,        module: '03' },
      { path: '/ads-performance', labelKey: 'nav.adsPerformance',    icon: TrendingUp,      module: '04' },
      { path: '/creative-audit',  labelKey: 'nav.creativeAudit',     icon: Video,           module: '05' },
      { path: '/sku-scale',       labelKey: 'nav.skuScale',          icon: Package,         module: '06' },
    ],
  },
  {
    phase: 'DECIDE',
    color: 'text-amber-400',
    items: [
      { path: '/diagnostic',  labelKey: 'nav.diagnostic',  icon: AlertTriangle, module: '07' },
      { path: '/action-plan', labelKey: 'nav.actionPlan',  icon: ListChecks,    module: '08' },
    ],
  },
  {
    phase: 'REPORT',
    color: 'text-emerald-400',
    items: [
      { path: '/ceo-report',     labelKey: 'nav.ceoReport',     icon: FileText,  module: '09' },
      { path: '/audit-workflow', labelKey: 'nav.auditWorkflow', icon: GitBranch, module: '12' },
    ],
  },
];

interface SidebarProps {
  isDemoMode: boolean;
  onToggleDemo: () => void;
}

export default function Sidebar({ isDemoMode, onToggleDemo }: SidebarProps) {
  const { t } = useLanguage();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-950 flex flex-col z-40 border-r border-gray-800">
      {/* Brand */}
      <div className="px-5 pt-5 pb-4 border-b border-gray-800">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' }}>
            <Activity size={14} className="text-white" />
          </div>
          <div>
            <span className="text-white font-bold text-sm tracking-tight leading-none">{t('brand.name')}</span>
          </div>
        </div>
        <p className="text-gray-600 text-xs mt-1.5 pl-9 leading-tight">{t('brand.sub')}</p>
      </div>

      {/* Demo Mode Toggle */}
      <div className="px-4 py-3 border-b border-gray-800">
        <button
          onClick={onToggleDemo}
          className={clsx(
            'w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all',
            isDemoMode
              ? 'bg-indigo-600/90 text-white shadow-sm shadow-indigo-900'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700/80 hover:text-gray-200'
          )}
        >
          <span className="flex items-center gap-2">
            {isDemoMode && <span className="w-1.5 h-1.5 rounded-full bg-indigo-300 animate-pulse" />}
            {t('demo.label')}
          </span>
          <div className={clsx(
            'w-8 h-4 rounded-full relative transition-all shrink-0',
            isDemoMode ? 'bg-indigo-300' : 'bg-gray-600'
          )}>
            <div className={clsx(
              'absolute top-0.5 w-3 h-3 rounded-full bg-white shadow-sm transition-all',
              isDemoMode ? 'left-4' : 'left-0.5'
            )} />
          </div>
        </button>
        {isDemoMode && (
          <p className="text-indigo-500 text-xs mt-2 px-1 leading-snug">{t('demo.context')}</p>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-4">
        {navPhases.map((phase) => (
          <div key={phase.phase}>
            {/* Phase label */}
            <p className={clsx('sidebar-phase-label mb-1.5', phase.color)}>
              {phase.phase}
            </p>
            <div className="space-y-0.5">
              {phase.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    clsx(
                      'flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-all group',
                      isActive
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-gray-500 hover:bg-gray-800 hover:text-gray-200'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon
                        size={14}
                        className={clsx(
                          'shrink-0',
                          isActive ? 'text-white' : 'text-gray-600 group-hover:text-gray-300'
                        )}
                      />
                      <span className="flex-1 font-medium leading-tight text-sm">{t(item.labelKey)}</span>
                      <span className={clsx(
                        'text-xs font-mono tabular-nums',
                        isActive ? 'text-indigo-200' : 'text-gray-700'
                      )}>{item.module}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-gray-800">
        <p className="text-gray-600 text-xs">{t('brand.version')}</p>
        <p className="text-gray-700 text-xs mt-0.5">{t('brand.edition')}</p>
      </div>
    </aside>
  );
}
