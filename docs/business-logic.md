# Business Logic & Formulas

## Overview

All business calculations in the TikTok Shop Audit OS are pure functions located in `src/utils/calculations.ts`. This document explains each formula, its purpose, and provides a worked example using a realistic SKU.

---

## 1. Unit Economics

### Net Revenue

```
Net Revenue = Discounted Price × (1 − Platform Fee % − Payment Fee %)
```

The platform (TikTok Shop) charges a platform fee and a payment processing fee, both deducted from gross revenue.

**Example:** SKU price = 349,000 VND, platform fee = 2%, payment fee = 1.5%
```
Net Revenue = 349,000 × (1 − 0.02 − 0.015)
            = 349,000 × 0.965
            = 336,785 VND
```

---

### Variable Cost

```
Affiliate Cost = Discounted Price × Affiliate Commission %
Variable Cost  = COGS + Packaging + Shipping + Gift + Affiliate Cost
```

Variable costs are all costs that change per unit sold.

**Example (Glow Serum Pro):**
```
Affiliate Cost = 349,000 × 0.10 = 34,900 VND
Variable Cost  = 85,000 + 12,000 + 22,000 + 8,000 + 34,900
               = 161,900 VND
```

---

### Contribution Margin

```
Contribution Margin (CM) = Net Revenue − Variable Cost
Contribution Margin %    = CM / Discounted Price × 100
```

This is the margin available to cover advertising costs and profit. It represents the maximum CPA the business can afford.

**Example:**
```
CM  = 336,785 − 161,900 = 174,885 VND
CM% = 174,885 / 349,000 × 100 = 50.1%
```

---

### Max Allowable CPA

```
Max Allowable CPA = Contribution Margin (before ads)
```

If you pay exactly the CM to acquire one customer, you break even (profit = 0). Spending above this means every order generates a loss.

**Example:** Max Allowable CPA = **174,885 VND**

---

### Break-Even CPA

Break-even CPA equals the Max Allowable CPA — the point where advertising cost exactly consumes the entire contribution margin.

---

### Minimum Required ROAS

```
Min Required ROAS = Discounted Price / Contribution Margin
```

The minimum ROAS below which the campaign is losing money.

**Example:**
```
Min Required ROAS = 349,000 / 174,885 = 2.0x
```

---

### Recommended Target CPA & ROAS

A 25% profit buffer is the industry standard for DTC brands on TikTok.

```
Recommended Target CPA  = CM × 0.75
Recommended Target ROAS = Discounted Price / Target CPA
```

**Example:**
```
Target CPA  = 174,885 × 0.75 = 131,164 VND
Target ROAS = 349,000 / 131,164 = 2.66x
```

---

### SKU Classification

| CM % | Classification | Meaning |
|------|---------------|---------|
| ≥ 35% | **Scalable** | Has margin to absorb paid acquisition at scale |
| 20–35% | **Borderline** | Marginal — optimize before scaling |
| < 20% | **Non-scalable** | Structural margin problem; paid ads will lose money |

---

## 2. Campaign Metrics

### ROAS

```
ROAS = Campaign Revenue / Campaign Spend
```

Return on ad spend. Measures how much revenue each VND of ad spend generates.

**Example:** Revenue = 12,450,000 VND, Spend = 3,800,000 VND → ROAS = **3.28x**

---

### CPA (Cost Per Acquisition)

```
CPA = Campaign Spend / Orders
```

The average cost to acquire one paying customer.

**Example:** Spend = 3,800,000 VND, Orders = 42 → CPA = **90,476 VND**

---

### CVR (Click-to-Order Conversion Rate)

```
CVR = (Orders / Clicks) × 100
```

Percentage of ad clicks that result in a completed purchase.

**Industry benchmarks (TikTok Shop Vietnam):**
- < 0.5% — Critical: product page or offer problem
- 0.5–1.0% — Below average: optimization needed
- 1.0–2.0% — Acceptable
- > 2.0% — Strong

---

### MER (Marketing Efficiency Ratio)

```
MER = Total Revenue (all channels) / Total Ad Spend
```

The blended efficiency of all ad spend against total business revenue. Unlike ROAS, MER captures revenue from all channels (organic, affiliate, returning) that were influenced by paid ads — giving a true picture of marketing ROI.

**Example:** Total GMV = 730,000,000 VND, Total Ad Spend = 195,000,000 VND → MER = **3.74x**

---

## 3. Campaign Funnel Diagnosis

The system automatically diagnoses each campaign based on its funnel metrics:

| Condition | Diagnosis | Root Cause | Recommended Action |
|-----------|-----------|-----------|-------------------|
| CPA > Max Allowable × 1.5 | **Critical — Structural Loss** | Campaign loses money on every order | Pause immediately |
| CTR < 1.5% | **Hook / Creative Problem** | Ad does not capture attention | Test new hooks and creative formats |
| CTR ≥ 2.0% but CVR < 0.8% | **Product Page Problem** | Traffic arrives but doesn't convert | Fix PDP: pricing, reviews, photos |
| ROAS < 3.0x | **ROAS Below Minimum** | Spend efficiency below break-even | Reduce budget, test creative refresh |
| CPA > Max Allowable | **CPA Above Break-Even** | Marginally unprofitable | Optimize CPM, creative, or offer |

---

## 4. Business Health Score (0–100)

Calculated from 5 weighted dimensions. Starts at 100 and deducts based on underperformance.

### Scoring Table

| Dimension | Condition | Deduction |
|-----------|-----------|-----------|
| **ROAS** | < 2x | −30 |
| | 2–3x | −20 |
| | 3–4x | −10 |
| | 4–5x | −5 |
| **Refund Rate** | > 8% | −20 |
| | 5–8% | −10 |
| | 3–5% | −5 |
| **Paid GMV Concentration** | > 70% | −20 |
| | 55–70% | −10 |
| | 40–55% | −5 |
| **CVR** | < 0.5% | −15 |
| | 0.5–1.0% | −8 |
| | 1.0–1.5% | −3 |
| **Contribution Margin %** | < 20% | −15 |
| | 20–30% | −8 |
| | 30–35% | −3 |

### Health Score Labels

| Score | Label | Meaning |
|-------|-------|---------|
| 75–100 | **Strong** | Business is healthy; safe to scale |
| 55–74 | **Watch** | Minor issues present; monitor closely |
| 35–54 | **At Risk** | Structural problems; fix before scaling |
| 0–34 | **Critical** | Immediate intervention required |

---

## 5. SKU Scale Readiness Score (0–100)

Scored across 4 weighted dimensions:

| Dimension | Weight | Formula |
|-----------|--------|---------|
| **Margin** | 30 pts | `min(30, (CM% / 50) × 30)` |
| **Conversion** | 25 pts | `min(25, (CVR / 2.0) × 25)` |
| **ROAS vs Target** | 25 pts | `min(25, (actualROAS / targetROAS) × 20)` |
| **Creative Supply** | 20 pts | `min(20, (winningCreatives / totalCreatives) × 20 + bonus)` |

**Refund penalty:** −10 pts if refund rate > 5%, −5 pts if 3–5%.

### Scale Readiness Classifications

| Score | Classification | Action |
|-------|---------------|--------|
| ≥ 70 pts | **Ready to Scale** | Increase budget now |
| 50–69 pts | **Needs Optimization** | Fix specific blocker first |
| 30–49 pts | **Test Further** | Insufficient data or too many gaps |
| < 30 pts | **Stop** | Cut budget; restructure |

---

## 6. Channel Concentration Risk

Uses the Herfindahl-Hirschman Index (HHI) adapted to a 0–100 scale:

```
HHI = Σ (channel_share%)²
Risk Score = round(HHI × 100)
```

A high concentration risk score means one channel dominates revenue — if that channel degrades (CPM spike, algorithm change), the entire business is at risk.

**Healthy channel mix target:**
- Paid ads: < 40% of GMV
- Affiliate: 20–30%
- Livestream: 15–25%
- Organic: 8–15%
- Returning customers: 10–15%+

---

## 7. Stress Testing

The stress test module simulates the impact of cost shocks on unit economics:

| Scenario | What Changes |
|----------|-------------|
| Discount +10% | Lowers discounted price by 10% |
| Affiliate Commission +3% | Increases affiliate cost |
| Refund Rate +5% | Increases effective cost per order |

The system recalculates CM, Max Allowable CPA, and viability for each scenario, allowing operators to model "what if" situations before committing to promotions or affiliate deals.
