// ============================================================
// useLocalizedDemoData — merges demoData with VI/ZH overrides
// Components import this instead of demoData directly
// ============================================================

import { useLanguage } from '../i18n/context';
import {
  demoBottlenecks, demoActions, demoExecutiveKPIs, demoMonthlyTrends,
} from './demoData';
import { viBottlenecks, viActions, viExecutiveKPIs, viMonthNames } from './viContent';
import { zhBottlenecks, zhActions, zhExecutiveKPIs, zhMonthNames } from './zhContent';

export function useLocalizedDemoData() {
  const { lang } = useLanguage();

  // English — return raw demo data as-is
  if (lang === 'en') {
    return {
      bottlenecks: demoBottlenecks,
      actions: demoActions,
      executiveKPIs: demoExecutiveKPIs,
      monthlyTrends: demoMonthlyTrends,
    };
  }

  // Chinese
  if (lang === 'zh') {
    const bottlenecks = demoBottlenecks.map(b => ({
      ...b,
      ...(zhBottlenecks[b.id] ?? {}),
    }));

    const actions = demoActions.map(a => ({
      ...a,
      ...(zhActions[a.id] ?? {}),
    }));

    const executiveKPIs = {
      ...demoExecutiveKPIs,
      topRisks: zhExecutiveKPIs.topRisks,
      topOpportunities: zhExecutiveKPIs.topOpportunities,
    };

    const monthlyTrends = demoMonthlyTrends.map(m => ({
      ...m,
      month: zhMonthNames[m.month] ?? m.month,
    }));

    return { bottlenecks, actions, executiveKPIs, monthlyTrends };
  }

  // Vietnamese (default)
  const bottlenecks = demoBottlenecks.map(b => ({
    ...b,
    ...(viBottlenecks[b.id] ?? {}),
  }));

  const actions = demoActions.map(a => ({
    ...a,
    ...(viActions[a.id] ?? {}),
  }));

  const executiveKPIs = {
    ...demoExecutiveKPIs,
    topRisks: viExecutiveKPIs.topRisks,
    topOpportunities: viExecutiveKPIs.topOpportunities,
  };

  const monthlyTrends = demoMonthlyTrends.map(m => ({
    ...m,
    month: viMonthNames[m.month] ?? m.month,
  }));

  return { bottlenecks, actions, executiveKPIs, monthlyTrends };
}
