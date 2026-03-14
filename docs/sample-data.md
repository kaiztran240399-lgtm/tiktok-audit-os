# Sample Data Guide

## Overview

The demo dataset represents **Glowly Beauty** — a fictional Vietnamese cosmetics brand operating on TikTok Shop. The dataset is designed to be realistic and diagnostic: it intentionally includes a mix of healthy, borderline, and underperforming SKUs and campaigns so every audit module has meaningful findings to display.

---

## Brand Profile

| Field | Value |
|-------|-------|
| Brand | Glowly Beauty |
| Category | Skincare & Cosmetics |
| Market | Vietnam (VND currency) |
| Data period | October–December 2024 (3 months) |
| SKUs | 10 active SKUs |
| Active campaigns | 7 paid ad campaigns |
| Creatives tested | 20 video creatives |

---

## SKU Catalog

| SKU ID | Product Name | Category | Discounted Price | CM % (approx.) | Status |
|--------|-------------|----------|-----------------|----------------|--------|
| SKU001 | Glow Serum Pro 30ml | Face Serum | 349,000 VND | ~50% | Hero |
| SKU002 | Hydra Toner Duo Set | Skincare Set | 599,000 VND | ~46% | Hero |
| SKU003 | Rose Lip Plumping Gloss | Lip Care | 149,000 VND | ~52% | Hero |
| SKU004 | Sunscreen SPF50+ 50ml | Sun Care | 269,000 VND | ~30% | Growing |
| SKU005 | Collagen Night Cream 50g | Moisturizer | 479,000 VND | ~38% | Growing |
| SKU006 | Vitamin C Brightening Mask | Face Mask | 199,000 VND | ~21% | Borderline |
| SKU007 | Anti-Acne Spot Treatment | Treatment | 145,000 VND | ~18% | Borderline |
| SKU008 | 3-Step Skincare Trial Kit | Starter Set | 299,000 VND | ~40% | Growing |
| SKU009 | Premium Eye Cream 15ml | Eye Care | 659,000 VND | ~17% | Losing |
| SKU010 | Micellar Cleansing Water 200ml | Cleanser | 129,000 VND | ~33% | Testing |

**Key diagnostic intent:** SKU007 and SKU009 have CM% below 20%, making them structurally non-scalable with paid ads. SKU006 is borderline. This ensures the Unit Economics module shows a meaningful mix of classifications.

---

## SKU Cost Structure (Example: SKU001 — Glow Serum Pro)

| Cost Component | Amount (VND) |
|----------------|-------------|
| Selling Price (listed) | 420,000 |
| Discounted Price | 349,000 |
| COGS | 85,000 |
| Packaging | 12,000 |
| Shipping | 22,000 |
| Gift Cost | 8,000 |
| Platform Fee (2%) | 6,980 |
| Payment Fee (1.5%) | 5,235 |
| Affiliate Commission (10%) | 34,900 |
| **Total Variable Cost** | **174,115** |
| **Net Revenue** | **336,785** |
| **Contribution Margin** | **~174,885 VND (~50.1%)** |
| Max Allowable CPA | 174,885 VND |
| Break-even ROAS | 2.0x |
| Recommended Target ROAS | 2.66x |

---

## GMV Source Data

Three months of GMV data show a realistic growth trajectory with intentional structural risk: paid ads represent ~52% of GMV in December — above the healthy threshold of 40%, which triggers the concentration risk flag.

| Month | Paid Ads | Affiliate | Livestream | Organic | Returning | Other | Total |
|-------|----------|-----------|-----------|---------|-----------|-------|-------|
| Oct 2024 | 285M | 98M | 42M | 35M | 28M | 12M | 500M VND |
| Nov 2024 | 342M | 125M | 68M | 41M | 35M | 15M | 626M VND |
| Dec 2024 | 398M | 148M | 92M | 52M | 42M | 18M | 750M VND |

**Diagnostic intent:** MoM growth is healthy (+25% in Dec), but paid dependency is growing. The GMV Source module highlights this as a risk requiring affiliate and livestream channel development.

---

## Ad Campaigns

The demo includes 7 campaigns across multiple SKUs and objectives.

| Campaign | SKU | ROAS | CPA (VND) | CTR | CVR | Status |
|----------|-----|------|-----------|-----|-----|--------|
| CA001 — Serum Hero Awareness | SKU001 | 3.42x | 118,000 | 3.2% | 1.8% | Profitable |
| CA002 — Toner Set Conversion | SKU002 | 2.81x | 195,000 | 2.4% | 1.2% | Marginal |
| CA003 — Lip Gloss Viral Push | SKU003 | 4.15x | 52,000 | 5.8% | 3.4% | Profitable |
| CA004 — Sunscreen Seasonal | SKU004 | 2.45x | 148,000 | 1.8% | 1.0% | Below target |
| CA005 — Night Cream Premium | SKU005 | 3.28x | 162,000 | 2.1% | 1.4% | Profitable |
| CA006 — Eye Cream Retargeting | SKU009 | 1.82x | 285,000 | 1.2% | 0.6% | Loss-making |
| CA007 — Trial Kit Bundle | SKU008 | 3.95x | 88,000 | 2.9% | 2.1% | Profitable |

**Diagnostic intent:**
- CA003 (Lip Gloss) is the standout performer — high CTR and CVR signal a strong creative + product-market fit
- CA006 (Eye Cream) has CPA far above the max allowable for SKU009 — it should be paused immediately
- CA004 (Sunscreen) has low CTR (1.8%) — a creative/hook problem flagged by the diagnosis engine

---

## Creative Dataset

20 video creatives are distributed across the campaigns. The creative audit module highlights:

- **Win rate:** 40% (8 of 20 creatives classified as "winning")
- **Creative velocity:** 6–8 new creatives tested in the most recent week
- **Concentration risk:** 3 creatives drive ~62% of paid revenue
- **Fatigue signal:** The top-performing creative (CRV001 — Serum Before/After) shows CTR declining over the past 3 weeks

---

## Bottlenecks

The dataset is constructed to produce 6 pre-identified bottlenecks in the Diagnostic Engine:

| ID | Type | Severity | Weekly Cost (VND) |
|----|------|----------|------------------|
| BN001 | Structural Loss — Eye Cream campaign | Critical | ~18,000,000 |
| BN002 | Livestream channel underdeveloped | High | ~25,000,000 |
| BN003 | Affiliate program at minimum viable scale | High | ~35,000,000 |
| BN004 | Creative concentration — top 3 creatives | High | ~15,000,000 |
| BN005 | Sunscreen CTR below 2% threshold | Medium | ~8,000,000 |
| BN006 | Return customer rate below 12% target | Medium | ~12,000,000 |

---

## Localized Content

The demo dataset includes full localized narrative content for all three languages:

| Language | File | Contents |
|----------|------|---------|
| English (base) | `src/data/demoData.ts` | All structured data, English text fields |
| Vietnamese | `src/data/viContent.ts` | Translated analysis text, insight labels, bottleneck descriptions |
| Chinese Simplified | `src/data/zhContent.ts` | Translated analysis text, insight labels, bottleneck descriptions |

Language overrides are merged at runtime by `src/data/useLocalizedDemoData.ts` — the base English dataset is spread-merged with the active language layer.

---

## Adding Your Own Data

To replace the demo dataset with real brand data:

1. Disable demo mode using the **Toggle Demo Mode** button in the sidebar
2. The system switches to empty state — modules show input prompts instead of pre-filled data
3. *(Planned)* A future release will include a structured data import form and TikTok Ads API integration

For development purposes, you can modify `src/data/demoData.ts` directly. All field types are documented in `src/types/index.ts`.
