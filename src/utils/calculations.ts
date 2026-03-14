// ============================================================
// BUSINESS CALCULATION ENGINE — TikTok Shop Audit OS
// All formulas documented for transparency
// ============================================================

import type { SKU, UnitEconomics, StressTestScenario, StressTestResult } from '../types';

/**
 * Core unit economics calculation for a single SKU
 *
 * FORMULAS:
 * Net Revenue = Discounted Price × (1 - Platform Fee % - Payment Fee %)
 * Affiliate Cost = Discounted Price × Affiliate Commission %
 * Variable Cost = COGS + Packaging + Shipping + Gift + Affiliate Cost
 * Contribution Margin = Net Revenue - Variable Cost
 * Contribution Margin % = Contribution Margin / Discounted Price
 * Max Allowable CPA = Contribution Margin (what you can afford to spend to acquire 1 order)
 * Break-even CPA = Contribution Margin (same as max allowable — at this point profit = 0)
 * Min Required ROAS = Discounted Price / Contribution Margin
 * Recommended Target CPA = Contribution Margin × 0.75 (keep 25% as profit buffer)
 * Recommended Target ROAS = Discounted Price / Recommended Target CPA
 */
export function calculateUnitEconomics(sku: SKU): UnitEconomics {
  const price = sku.discountedPrice;

  // Revenue after platform fees
  const platformFee = price * sku.platformFeePct;
  const paymentFee = price * sku.paymentFeePct;
  const netRevenue = price - platformFee - paymentFee;

  // Variable costs
  const affiliateCost = price * sku.affiliateCommissionPct;
  const variableCost = sku.cogs + sku.packagingCost + sku.shippingCost + sku.giftCost + affiliateCost;

  // Contribution margin (before advertising)
  const contributionMarginBeforeAds = netRevenue - variableCost;
  const contributionMarginPct = (contributionMarginBeforeAds / price) * 100;

  // CPA / ROAS thresholds
  const maxAllowableCPA = contributionMarginBeforeAds;
  const breakEvenCPA = contributionMarginBeforeAds;  // At this CPA, profit = 0

  // Minimum ROAS to break even
  const minRequiredROAS = price / contributionMarginBeforeAds;

  // Recommended targets (25% profit buffer — industry standard for DTC)
  const recommendedTargetCPA = contributionMarginBeforeAds * 0.75;
  const recommendedTargetROAS = price / recommendedTargetCPA;

  // Classification
  let classification: UnitEconomics['classification'];
  if (contributionMarginPct >= 35) {
    classification = 'scalable';
  } else if (contributionMarginPct >= 20) {
    classification = 'borderline';
  } else {
    classification = 'non-scalable';
  }

  return {
    skuId: sku.id,
    grossRevenue: price,
    netRevenue,
    variableCost,
    contributionMarginBeforeAds,
    contributionMarginPct,
    maxAllowableCPA,
    breakEvenCPA,
    minRequiredROAS,
    recommendedTargetCPA,
    recommendedTargetROAS,
    classification,
  };
}

/**
 * Stress test: simulate impact of cost changes on unit economics
 */
export function runStressTest(sku: SKU, scenario: StressTestScenario): StressTestResult {
  const modifiedSKU: SKU = {
    ...sku,
    discountedPrice: sku.discountedPrice * (1 + scenario.discountChange / 100),
    affiliateCommissionPct: sku.affiliateCommissionPct + scenario.affiliateChange / 100,
    refundRatePct: sku.refundRatePct + scenario.refundChange / 100,
  };

  const economics = calculateUnitEconomics(modifiedSKU);
  const adsCostImpact = sku.discountedPrice * (scenario.adsCostChange / 100);
  const adjustedMargin = economics.contributionMarginBeforeAds - adsCostImpact;

  return {
    scenario: scenario.label,
    contributionMargin: adjustedMargin,
    maxAllowableCPA: Math.max(0, adjustedMargin),
    isViable: adjustedMargin > 0,
  };
}

/**
 * Calculate ROAS for a campaign
 */
export function calculateROAS(revenue: number, spend: number): number {
  if (spend === 0) return 0;
  return revenue / spend;
}

/**
 * Calculate CPA
 */
export function calculateCPA(spend: number, orders: number): number {
  if (orders === 0) return 0;
  return spend / orders;
}

/**
 * Calculate CVR (click to order)
 */
export function calculateCVR(orders: number, clicks: number): number {
  if (clicks === 0) return 0;
  return (orders / clicks) * 100;
}

/**
 * Calculate MER (Marketing Efficiency Ratio)
 * MER = Total Revenue / Total Ad Spend (blended across all channels)
 */
export function calculateMER(totalRevenue: number, totalSpend: number): number {
  if (totalSpend === 0) return 0;
  return totalRevenue / totalSpend;
}

/**
 * Diagnose campaign health based on funnel metrics
 */
export type CampaignDiagnosis = {
  issue: string;
  key: string;
  cause: string;
  action: string;
  severity: 'critical' | 'warning' | 'ok';
};

export function diagnoseCampaign(campaign: {
  ctr: number;
  cvr: number;
  cpa: number;
  roas: number;
  maxAllowableCPA: number;
}): CampaignDiagnosis {
  const { ctr, cvr, cpa, roas, maxAllowableCPA } = campaign;

  if (cpa > maxAllowableCPA * 1.5) {
    return {
      issue: 'CPA critically above break-even',
      key: 'ads.diagnosis.cpaCritical',
      cause: 'Campaign is loss-making at current performance levels',
      action: 'Pause immediately and reassess unit economics',
      severity: 'critical',
    };
  }

  if (ctr < 1.5) {
    return {
      issue: 'Low CTR — Hook / Creative Problem',
      key: 'ads.diagnosis.lowCTR',
      cause: 'Ad creative is not capturing attention or thumb-stopping',
      action: 'Test new hooks, creative angles, and formats immediately',
      severity: 'critical',
    };
  }

  if (ctr >= 2.0 && cvr < 0.8) {
    return {
      issue: 'Good CTR but Poor CVR — Product Page Problem',
      key: 'ads.diagnosis.goodCTRBadCVR',
      cause: 'Traffic is reaching the PDP but not converting — offer, pricing, or social proof issue',
      action: 'Audit PDP: pricing anchor, reviews, photos, bullet points, promotional offer',
      severity: 'warning',
    };
  }

  if (roas < 3.0) {
    return {
      issue: 'ROAS below minimum threshold',
      key: 'ads.diagnosis.lowROAS',
      cause: 'Spend efficiency is insufficient to cover variable costs',
      action: 'Reduce budget and test creative refresh; check if SKU economics support paid ads',
      severity: 'critical',
    };
  }

  if (cpa > maxAllowableCPA) {
    return {
      issue: 'CPA above maximum allowable',
      key: 'ads.diagnosis.cpaAboveMax',
      cause: 'Campaign is marginally unprofitable — every order costs more than it earns',
      action: 'Reduce CPMs through creative testing, tighten targeting, improve offer on PDP',
      severity: 'warning',
    };
  }

  return {
    issue: 'Campaign performing within acceptable range',
    key: 'ads.diagnosis.ok',
    cause: 'No immediate structural issues detected',
    action: 'Monitor weekly; look for scaling opportunities if ROAS is consistently above target',
    severity: 'ok',
  };
}

/**
 * Calculate GMV concentration risk score
 * Higher score = more at-risk (over-reliant on one channel)
 */
export function calculateChannelConcentrationRisk(pcts: number[]): number {
  // Using Herfindahl-Hirschman Index (HHI) simplified
  const hhi = pcts.reduce((sum, pct) => sum + Math.pow(pct / 100, 2), 0);
  return Math.round(hhi * 100); // 0–100 scale
}

/**
 * Format currency (VND)
 */
export function formatVND(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toFixed(1)}B`;
  }
  if (amount >= 1_000_000) {
    return `${(amount / 1_000_000).toFixed(0)}M`;
  }
  if (amount >= 1_000) {
    return `${(amount / 1_000).toFixed(0)}k`;
  }
  return amount.toFixed(0);
}

/**
 * Format percentage
 */
export function formatPct(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format multiplier (e.g. ROAS)
 */
export function formatMultiplier(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}x`;
}

/**
 * Calculate overall business health score (0–100)
 */
export function calculateHealthScore(params: {
  overallROAS: number;
  refundRate: number;
  paidAdsPct: number;
  avgCVR: number;
  contributionMarginPct: number;
}): { score: number; label: 'strong' | 'watch' | 'at-risk' | 'critical' } {
  let score = 100;

  // ROAS scoring
  if (params.overallROAS < 2) score -= 30;
  else if (params.overallROAS < 3) score -= 20;
  else if (params.overallROAS < 4) score -= 10;
  else if (params.overallROAS < 5) score -= 5;

  // Refund rate penalty
  if (params.refundRate > 0.08) score -= 20;
  else if (params.refundRate > 0.05) score -= 10;
  else if (params.refundRate > 0.03) score -= 5;

  // Paid ads concentration risk
  if (params.paidAdsPct > 0.70) score -= 20;
  else if (params.paidAdsPct > 0.55) score -= 10;
  else if (params.paidAdsPct > 0.40) score -= 5;

  // CVR scoring
  if (params.avgCVR < 0.5) score -= 15;
  else if (params.avgCVR < 1.0) score -= 8;
  else if (params.avgCVR < 1.5) score -= 3;

  // Contribution margin
  if (params.contributionMarginPct < 20) score -= 15;
  else if (params.contributionMarginPct < 30) score -= 8;
  else if (params.contributionMarginPct < 35) score -= 3;

  score = Math.max(0, Math.min(100, score));

  let label: 'strong' | 'watch' | 'at-risk' | 'critical';
  if (score >= 75) label = 'strong';
  else if (score >= 55) label = 'watch';
  else if (score >= 35) label = 'at-risk';
  else label = 'critical';

  return { score, label };
}

/**
 * Classify a creative's performance
 */
export function classifyCreativePerformance(roas: number, ctr: number, targetROAS: number): 'winning' | 'testing' | 'fatigued' | 'losing' {
  if (roas >= targetROAS * 1.2 && ctr >= 3.0) return 'winning';
  if (roas >= targetROAS * 0.8) return 'testing';
  if (roas >= targetROAS * 0.5) return 'fatigued';
  return 'losing';
}

/**
 * Calculate scale readiness score for a SKU
 */
export function calculateScaleReadiness(params: {
  contributionMarginPct: number;
  avgCVR: number;
  avgROAS: number;
  targetROAS: number;
  creativeCount: number;
  winningCreatives: number;
  refundRate: number;
}): number {
  let score = 0;

  // Margin component (30 pts)
  const marginScore = Math.min(30, (params.contributionMarginPct / 50) * 30);
  score += marginScore;

  // Conversion component (25 pts)
  const cvrScore = Math.min(25, (params.avgCVR / 2.0) * 25);
  score += cvrScore;

  // ROAS vs target (25 pts)
  const roasRatio = params.avgROAS / params.targetROAS;
  const roasScore = Math.min(25, roasRatio * 20);
  score += roasScore;

  // Creative supply (20 pts)
  const creativeScore = Math.min(20, ((params.winningCreatives / Math.max(1, params.creativeCount)) * 20) + (params.creativeCount >= 3 ? 5 : 0));
  score += creativeScore;

  // Refund penalty
  if (params.refundRate > 0.05) score -= 10;
  else if (params.refundRate > 0.03) score -= 5;

  return Math.round(Math.max(0, Math.min(100, score)));
}
