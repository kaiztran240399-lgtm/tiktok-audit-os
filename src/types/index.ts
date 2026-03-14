// ============================================================
// CORE TYPE DEFINITIONS — TikTok Shop Performance Audit OS
// ============================================================

// ---- SKU / Product ----
export interface SKU {
  id: string;
  name: string;
  category: string;
  sellingPrice: number;          // VND
  discountedPrice: number;       // VND (actual checkout price)
  aovImpact: number;             // AOV multiplier from bundles
  cogs: number;                  // Cost of goods sold
  packagingCost: number;
  platformFeePct: number;        // % e.g. 0.02 = 2%
  paymentFeePct: number;
  shippingCost: number;
  affiliateCommissionPct: number;
  refundRatePct: number;
  giftCost: number;              // Free gift / bonus cost
  unitsSold: number;
  status: 'hero' | 'growing' | 'borderline' | 'losing' | 'testing';
}

// ---- Unit Economics (calculated) ----
export interface UnitEconomics {
  skuId: string;
  grossRevenue: number;
  netRevenue: number;            // After platform + payment fees
  variableCost: number;         // COGS + packaging + shipping + gift + affiliate
  contributionMarginBeforeAds: number;
  contributionMarginPct: number;
  maxAllowableCPA: number;
  breakEvenCPA: number;
  minRequiredROAS: number;
  recommendedTargetCPA: number;
  recommendedTargetROAS: number;
  classification: 'scalable' | 'borderline' | 'non-scalable';
}

// ---- GMV Source ----
export interface GMVSourceEntry {
  month: string;                 // "2024-11", "2024-12", etc.
  paidAds: number;
  affiliate: number;
  livestream: number;
  organic: number;
  returningCustomers: number;
  other: number;
}

export interface GMVSourceSummary {
  source: string;
  gmv: number;
  orders: number;
  pct: number;
  avgROAS?: number;
  marginRisk: 'low' | 'medium' | 'high';
}

// ---- Ads Campaign ----
export interface AdCampaign {
  id: string;
  date: string;
  campaignName: string;
  adGroup: string;
  skuId: string;
  spend: number;
  impressions: number;
  clicks: number;
  ctr: number;                   // %
  cpc: number;
  productPageViews: number;
  addToCart: number;
  checkoutInitiated: number;
  orders: number;
  revenue: number;
  cpa: number;
  roas: number;
  cvr: number;                   // clicks → orders %
  objective: 'conversion' | 'traffic' | 'awareness';
  status: 'scale' | 'stable' | 'watch' | 'kill' | 'testing';
}

// ---- Creative ----
export interface Creative {
  id: string;
  name: string;
  type: 'ugc' | 'founder' | 'testimonial' | 'demo' | 'problem-solution' | 'before-after' | 'offer-led' | 'review' | 'comparison';
  skuId: string;
  hookAngle: string;
  hookText: string;
  creatorType: 'internal' | 'koc' | 'kol' | 'ugc-seeding';
  spend: number;
  impressions: number;
  ctr: number;
  cpa: number;
  roas: number;
  thumbStopRate: number;         // 3-sec view rate
  videoDuration: number;         // seconds
  postingDate: string;
  status: 'winning' | 'testing' | 'fatigued' | 'losing';
}

// ---- SKU Scale Readiness ----
export interface ScaleReadiness {
  skuId: string;
  marginScore: number;           // 0–100
  conversionScore: number;
  creativeScore: number;
  volumeScore: number;
  riskScore: number;             // lower is better
  overallScore: number;
  classification: 'ready-to-scale' | 'needs-optimization' | 'test-further' | 'stop';
  recommendedChannel: ('paid-ads' | 'affiliate' | 'livestream' | 'bundle')[];
  primaryAction: string;
}

// ---- Bottleneck / Diagnostic ----
export interface Bottleneck {
  id: string;
  category: 'margin' | 'conversion' | 'creative' | 'structure' | 'product' | 'channel' | 'operations';
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  problem: string;
  whyItMatters: string;
  evidence: string;
  businessRisk: string;
  recommendedFix: string;
  // Operator-grade fields
  costPerWeek?: number;    // VND lost per week without a fix
  timeToFix?: string;      // Realistic fix duration (e.g. "2 ngày", "3 tuần")
  fixROI?: string;         // Estimated return ratio (e.g. "35:1")
  fixPriority?: number;    // Fix sequence (1 = do first)
  unlockedBy?: string;     // BN id that should be fixed before this one
}

// ---- Action ----
export interface Action {
  id: string;
  horizon: '7-days' | '30-days' | '60-90-days';
  function: 'ads' | 'creative' | 'sku' | 'affiliate' | 'livestream' | 'pricing' | 'reporting';
  title: string;
  description: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  expectedImpact: string;
  difficulty: 'easy' | 'medium' | 'hard';
  owner: string;
  reasoning: string;
  // Operator-grade fields
  successMetric?: string;    // How to know the action worked
  week1Steps?: string[];     // Concrete first 3 steps (for 7-day actions)
  dependencies?: string[];   // Action IDs that must come first
}

// ---- Forecast Scenario ----
export interface ForecastScenario {
  id: string;
  labelKey: string;         // i18n key
  gmvM: number;             // Projected GMV in millions VND
  spendM: number;           // Projected ad spend in millions VND
  marginM: number;          // Projected contribution margin in millions VND
  roas: number;             // Projected overall ROAS
  actionsRequired: string[];// Action IDs required for this scenario
  noteKey: string;          // i18n key for scenario note
}

// ---- Executive KPIs ----
export interface ExecutiveKPIs {
  totalGMV: number;
  totalAdSpend: number;
  overallROAS: number;
  overallMER: number;
  totalOrders: number;
  overallAOV: number;
  averageCPA: number;
  estimatedContributionProfit: number;
  refundCancelRate: number;
  healthScore: 'strong' | 'watch' | 'at-risk' | 'critical';
  healthScoreValue: number;      // 0–100
  topRisks: string[];
  topOpportunities: string[];
}

// ---- Monthly Trend ----
export interface MonthlyTrend {
  month: string;
  gmv: number;
  spend: number;
  roas: number;
  orders: number;
  cpa: number;
  contributionMargin: number;
}

// ---- App State ----
export interface AppState {
  isDemoMode: boolean;
  skus: SKU[];
  gmvSources: GMVSourceEntry[];
  campaigns: AdCampaign[];
  creatives: Creative[];
  monthlyTrends: MonthlyTrend[];
}

// ---- Stress Test ----
export interface StressTestScenario {
  label: string;
  discountChange: number;        // percentage point change
  affiliateChange: number;
  adsCostChange: number;
  refundChange: number;
}

export interface StressTestResult {
  scenario: string;
  contributionMargin: number;
  maxAllowableCPA: number;
  isViable: boolean;
}
