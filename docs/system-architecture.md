# System Architecture

## Overview

TikTok Shop Performance Audit OS is a single-page React application. It has no backend server — all business logic runs in the browser, and data is either loaded from static demo datasets or (in future versions) fetched from external APIs.

---

## Folder Structure

```
src/
├── App.tsx                    # Root component: routing + layout shell
├── main.tsx                   # React entry point
├── index.css                  # Global styles (Tailwind base)
│
├── pages/                     # One file per audit module
│   ├── ExecutiveOverview.tsx  # Module 01
│   ├── UnitEconomics.tsx      # Module 02
│   ├── GMVSource.tsx          # Module 03
│   ├── AdsPerformance.tsx     # Module 04
│   ├── CreativeAudit.tsx      # Module 05
│   ├── SKUScaleReadiness.tsx  # Module 06
│   ├── DiagnosticEngine.tsx   # Module 07
│   ├── ActionPlan.tsx         # Module 08
│   ├── CEOReport.tsx          # Module 09
│   └── AuditWorkflow.tsx      # Module 12
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx        # Navigation, demo toggle, language switcher
│   │   └── Header.tsx         # Page header with breadcrumb and language buttons
│   └── ui/
│       ├── Badge.tsx          # Status badge (severity, priority, etc.)
│       ├── KPICard.tsx        # Metric card with value, trend, status
│       ├── InsightCard.tsx    # Insight block with icon, title, and action
│       ├── HealthScore.tsx    # Circular health score indicator
│       └── SectionHeader.tsx  # Section heading component
│
├── data/
│   ├── demoData.ts            # Base English demo dataset (SKUs, campaigns, creatives, etc.)
│   ├── viContent.ts           # Vietnamese narrative overrides
│   ├── zhContent.ts           # Chinese Simplified narrative overrides
│   └── useLocalizedDemoData.ts  # Merge hook: base + language content layer
│
├── i18n/
│   ├── context.tsx            # Language context: { lang, t(), setLang() }
│   └── translations/
│       └── ui.ts              # All UI label translations: t(vi, zh, en) per key
│
├── types/
│   └── index.ts               # TypeScript interfaces for all data entities
│
└── utils/
    └── calculations.ts        # Pure business logic functions (no side effects)
```

---

## Module Architecture

Each page in `src/pages/` follows the same pattern:

```tsx
export default function ModuleName() {
  const { t, lang } = useLanguage();           // UI label translation
  const { bottlenecks, actions, ... } = useLocalizedDemoData();  // Localized data

  // Derived state + calculations
  const metrics = useMemo(() => calculateUnitEconomics(sku), [sku]);

  return (
    // JSX with Tailwind classes
    // Recharts for data visualization
    // UI components from components/ui/
  );
}
```

---

## Data Flow

```
demoData.ts (English base)
        │
        ├── lang === 'vi' → merge with viContent.ts
        ├── lang === 'zh' → merge with zhContent.ts
        └── lang === 'en' → use as-is
        │
        ▼
useLocalizedDemoData()
        │
        ▼
    Page Component
        │
        ├── UI labels via t('key')  ← from i18n/translations/ui.ts
        └── Content via data props  ← bottlenecks, actions, KPIs, etc.
```

---

## Routing

Routes are defined in `App.tsx` using React Router DOM 6:

| Path | Component |
|------|-----------|
| `/` | ExecutiveOverview |
| `/unit-economics` | UnitEconomics |
| `/gmv-source` | GMVSource |
| `/ads-performance` | AdsPerformance |
| `/creative-audit` | CreativeAudit |
| `/sku-scale` | SKUScaleReadiness |
| `/diagnostic` | DiagnosticEngine |
| `/action-plan` | ActionPlan |
| `/ceo-report` | CEOReport |
| `/audit-workflow` | AuditWorkflow |

---

## State Management

There is no global state manager (no Redux, no Zustand). State is kept simple:

- **Language state** — managed in `i18n/context.tsx`, persisted to `localStorage`
- **Demo mode** — lifted into `App.tsx`, passed as props to Sidebar
- **Per-page state** — local `useState` and `useMemo` hooks within each page
- **No server state** — all data is static (demo mode) or will be fetched per-session in future

---

## i18n System

The custom internationalization system has two layers:

### Layer 1: UI Labels (`i18n/translations/ui.ts`)

All interface text (button labels, column headers, section titles) is defined as:

```ts
export const uiTranslations = {
  'module.key': t('Vietnamese text', '中文文本', 'English text'),
  // ...
};
```

The `t()` helper creates a record `{ vi, zh, en }`. The `useLanguage()` hook exposes `t(key)` which resolves the current language.

### Layer 2: Content Data (`viContent.ts`, `zhContent.ts`)

Longer narrative content (bottleneck titles, problem descriptions, action plan steps) is maintained as separate override files, merged at runtime:

```ts
// useLocalizedDemoData.ts
const bottlenecks = demoBottlenecks.map(b => ({
  ...b,                          // English base
  ...(viBottlenecks[b.id] ?? {}), // VI overrides (title, problem, etc.)
}));
```

---

## Business Logic Layer

All calculations are pure functions in `src/utils/calculations.ts`:

| Function | Purpose |
|----------|---------|
| `calculateUnitEconomics(sku)` | Contribution margin, CPA/ROAS thresholds |
| `runStressTest(sku, scenario)` | Impact simulation for cost changes |
| `calculateROAS(revenue, spend)` | Campaign ROAS |
| `calculateCPA(spend, orders)` | Cost per acquisition |
| `calculateMER(revenue, spend)` | Marketing efficiency ratio |
| `diagnoseCampaign(metrics)` | Funnel diagnosis (CTR/CVR/CPA) |
| `calculateHealthScore(params)` | Overall business health (0–100) |
| `calculateScaleReadiness(params)` | SKU scale readiness score (0–100) |
| `calculateChannelConcentrationRisk(pcts)` | HHI-based channel risk score |

These functions have no dependencies on React or any external state — they can be unit tested in isolation.
