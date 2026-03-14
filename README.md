# TikTok Shop Performance Audit OS

> A structured internal operating system for diagnosing TikTok Shop e-commerce businesses before scaling performance marketing.

**Live Demo:** [https://tiktok-audit-os.vercel.app](https://tiktok-audit-os.vercel.app)

---

## Overview

Most e-commerce operators scale ads before understanding their unit economics. They run campaigns without knowing their break-even CPA, without diagnosing why conversion rates are low, and without a structured method to find the real growth bottlenecks.

**TikTok Shop Performance Audit OS** solves this by providing a 7-step structured audit framework used by performance marketing operators to fully diagnose a TikTok Shop business before committing budget to scaling.

The system is built as an internal operator tool — not a public-facing analytics dashboard. It is designed to be used during a client or brand onboarding audit, producing a structured set of findings, bottleneck diagnoses, and a prioritized action plan.

---

## Key Modules

| # | Module | Purpose |
|---|--------|---------|
| 01 | **Executive Overview** | Top-level business health score, KPIs, and risk/opportunity summary |
| 02 | **Unit Economics Audit** | SKU-level contribution margin, break-even CPA, and ROAS thresholds |
| 03 | **GMV Source Analysis** | Channel mix breakdown — paid, affiliate, livestream, organic, returning |
| 04 | **Ads Performance Audit** | Campaign-level ROAS, CPA vs. max allowable, creative diagnosis |
| 05 | **Creative Audit** | Creative velocity, win rate, fatigue detection, hook angle analysis |
| 06 | **SKU Scale Readiness** | Multi-dimensional readiness score before scaling paid budget |
| 07 | **Bottleneck Diagnosis Engine** | Structured bottleneck identification with cost-per-week and fix ROI |
| 08 | **Action Plan Generator** | Prioritized 7-day, 30-day, and 60–90-day operator action plan |
| 09 | **CEO Executive Report** | Board-ready summary with forecast scenarios and investment logic |
| 12 | **Audit Workflow** | Step-by-step methodology guide for running the full audit |

---

## Demo

The live demo at [https://tiktok-audit-os.vercel.app](https://tiktok-audit-os.vercel.app) runs on a fully populated mock dataset representing a cosmetics TikTok Shop.

- **Toggle Demo Mode** in the sidebar to enable/disable demo data
- **Switch language** between 🇻🇳 Vietnamese / 🇨🇳 Chinese / 🇬🇧 English using the header toggle
- All modules are fully functional with the mock dataset

---

## Business Logic

The system is built around the core economic model of a TikTok DTC (direct-to-consumer) business:

### Contribution Margin Framework

```
Net Revenue = Selling Price × (1 - Platform Fee % - Payment Fee %)
Variable Cost = COGS + Packaging + Shipping + Gift Cost + Affiliate Commission
Contribution Margin = Net Revenue - Variable Cost
Contribution Margin % = Contribution Margin / Selling Price
```

### CPA & ROAS Thresholds

```
Max Allowable CPA = Contribution Margin Before Ads
Break-even ROAS = Selling Price / Contribution Margin
Recommended Target CPA = Contribution Margin × 0.75  (25% profit buffer)
Recommended Target ROAS = Selling Price / Target CPA
```

### SKU Classification

| CM % | Classification |
|------|---------------|
| ≥ 35% | Scalable — ready for paid acquisition |
| 20–35% | Borderline — optimize before scaling |
| < 20% | Non-scalable — structural margin problem |

### Business Health Score (0–100)

Calculated from 5 weighted dimensions:
- Overall ROAS vs. breakeven
- Refund / cancellation rate
- Paid ads GMV concentration risk
- Average conversion rate (CVR)
- Contribution margin percentage

---

## System Architecture

```
src/
├── pages/           # 10 audit module pages (one per route)
├── components/
│   ├── layout/      # Sidebar + Header (navigation, language switcher, demo toggle)
│   └── ui/          # Reusable components: Badge, KPICard, InsightCard, HealthScore
├── data/
│   ├── demoData.ts           # Base English demo dataset (SKUs, campaigns, creatives)
│   ├── viContent.ts          # Vietnamese overrides for demo content
│   ├── zhContent.ts          # Chinese Simplified overrides for demo content
│   └── useLocalizedDemoData.ts  # Hook that merges base + language overrides
├── i18n/
│   ├── context.tsx           # Language context provider
│   └── translations/ui.ts    # All UI labels in VI / ZH / EN
├── types/index.ts   # TypeScript interfaces: SKU, Campaign, Bottleneck, Action, etc.
└── utils/
    └── calculations.ts  # All business logic formulas
```

**Data flow:**
1. `demoData.ts` holds the canonical English dataset
2. `useLocalizedDemoData()` merges it with language-specific content layers
3. Pages consume the localized data + use `t()` from `useLanguage()` for UI labels
4. Business calculations are pure functions in `calculations.ts`

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build | Vite 5 |
| Styling | Tailwind CSS 3 |
| Charts | Recharts 2 |
| Routing | React Router DOM 6 |
| Icons | Lucide React |
| i18n | Custom context-based system (VI / ZH / EN) |
| Deployment | Vercel |

---

## Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/tiktok-audit-os.git
cd tiktok-audit-os

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npx vite build
```

The app runs at `http://localhost:5173` by default.

---

## Operator Use Case

A growth operator running this audit on a new TikTok Shop client would work through the modules in order:

1. **Unit Economics** — Establish which SKUs have the margin to support paid acquisition
2. **GMV Source** — Identify over-reliance on any single channel (typically paid ads)
3. **Ads Performance** — Find campaigns running above max allowable CPA
4. **Creative Audit** — Detect creative fatigue, low velocity, and concentration risk
5. **SKU Scale Readiness** — Score each SKU before increasing budget
6. **Bottleneck Diagnosis** — Prioritize the 3–5 biggest structural blockers with cost-per-week impact
7. **Action Plan** — Output a prioritized 7/30/60-day action plan with owner, steps, and success metrics

The result is a full diagnostic report deliverable in the CEO Executive Report module.

---

## Internationalization

The system supports three languages simultaneously:

- 🇻🇳 **Vietnamese** (default) — primary market target
- 🇨🇳 **Chinese Simplified** — for Chinese operators and investors
- 🇬🇧 **English** — universal fallback

The i18n system uses a two-layer approach:
- **UI layer** (`i18n/translations/ui.ts`) — all interface labels translated per language
- **Content layer** (`data/viContent.ts`, `data/zhContent.ts`) — full narrative analysis content per language, merged at runtime via `useLocalizedDemoData()`

---

## Roadmap

Potential future improvements:

- **TikTok API integration** — pull live campaign data from TikTok Ads Manager
- **Shopify integration** — sync order and SKU data directly
- **Real-time data ingestion** — replace demo mode with live brand data
- **AI insight engine** — LLM-generated bottleneck analysis and recommendations
- **Multi-store support** — manage audits across multiple brands/accounts
- **PDF export** — generate printable CEO Report PDF
- **Benchmark database** — industry benchmarks by category (beauty, fashion, electronics)

---

## Documentation

- [System Architecture](./docs/system-architecture.md)
- [Audit Methodology](./docs/audit-methodology.md)
- [Business Logic & Formulas](./docs/business-logic.md)
- [Sample Data Guide](./docs/sample-data.md)

---

## License

MIT — free to use, modify, and distribute.

---

*Built for performance marketing operators who need to see the full picture before touching the budget.*
