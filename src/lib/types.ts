export type RevenueSource =
  | "stripe"
  | "patreon"
  | "substack"
  | "bank"
  | "manual";

export type RecognitionBasis =
  | "actual"
  | "expected"
  | "reconciliation_only";

export type RevenueEventType =
  | "charge"
  | "invoice"
  | "payment"
  | "refund"
  | "fee"
  | "payout"
  | "pledge"
  | "subscription"
  | "bank_deposit"
  | "manual_adjustment";

export type SubscriptionStatus =
  | "active"
  | "trialing"
  | "past_due"
  | "canceled"
  | "paused"
  | "unknown";

export type BankTransactionType = "deposit" | "expense" | "transfer" | "unknown";

export type ReconciliationStatus =
  | "candidate"
  | "matched"
  | "review_required"
  | "rejected";

export type ConnectorName =
  | "stripe"
  | "patreon"
  | "substack"
  | "meta"
  | "bank_csv";

export type ConnectorSyncStatus =
  | "queued"
  | "running"
  | "succeeded"
  | "failed"
  | "partial";

export type RevenueEvent = {
  id: string;
  source: RevenueSource;
  sourceId: string;
  eventType: RevenueEventType;
  recognitionBasis: RecognitionBasis;
  occurredAt: string;
  currency: string;
  amountCents: number;
  feeCents?: number;
  productId?: string;
  customerRef?: string;
  metadata?: Record<string, string | number | boolean | null>;
};

export type SubscriptionRecord = {
  id: string;
  source: Extract<RevenueSource, "stripe" | "patreon" | "substack">;
  sourceId: string;
  status: SubscriptionStatus;
  customerRef?: string;
  productId?: string;
  tierName?: string;
  amountCents: number;
  currency: string;
  interval: "month" | "year" | "one_time" | "unknown";
  startedAt?: string;
  canceledAt?: string;
  currentPeriodEndsAt?: string;
};

export type BankTransaction = {
  id: string;
  sourceId: string;
  postedAt: string;
  description: string;
  amountCents: number;
  currency: string;
  type: BankTransactionType;
  category?: string;
  sourceTag?: RevenueSource | "expense" | "unknown";
  dedupeKey: string;
  needsReview: boolean;
};

export type ReconciliationMatch = {
  id: string;
  bankTransactionId: string;
  revenueEventIds: string[];
  status: ReconciliationStatus;
  amountCents: number;
  confidence: number;
  reason: string;
  matchedAt?: string;
};

export type AudienceSnapshot = {
  id: string;
  source: "facebook" | "instagram" | "youtube" | "x" | "tiktok" | "email" | "manual";
  capturedAt: string;
  audienceCount: number;
  reach?: number;
  impressions?: number;
  watchTimeSeconds?: number;
  engagementCount?: number;
  profileVisits?: number;
  linkClicks?: number;
};

export type ContentMetric = {
  id: string;
  source: AudienceSnapshot["source"];
  contentId: string;
  title: string;
  publishedAt?: string;
  capturedAt: string;
  reach?: number;
  impressions?: number;
  watchTimeSeconds?: number;
  engagementCount?: number;
  linkClicks?: number;
  conversionCount?: number;
  attributedRevenueCents?: number;
};

export type Campaign = {
  id: string;
  name: string;
  source?: string;
  medium?: string;
  campaignCode?: string;
  landingPage?: string;
  startsAt?: string;
  endsAt?: string;
};

export type AttributionTouchpoint = {
  id: string;
  campaignId?: string;
  source: string;
  medium?: string;
  contentId?: string;
  landingPage?: string;
  referralCode?: string;
  stripeMetadataKey?: string;
  customerRef?: string;
  occurredAt: string;
  convertedRevenueEventId?: string;
};

export type ConnectorSyncRun = {
  id: string;
  connector: ConnectorName;
  status: ConnectorSyncStatus;
  startedAt: string;
  finishedAt?: string;
  recordsSeen: number;
  recordsImported: number;
  errorMessage?: string;
};

export type MetricSnapshot = {
  id: string;
  periodStart: string;
  periodEnd: string;
  grossActualRevenueCents: number;
  netActualRevenueCents: number;
  expectedRevenueCents: number;
  reconciledRevenueCents: number;
  unreconciledRevenueCents: number;
  activeSubscribers: number;
  expensesCents: number;
  netProfitCents: number;
  platformConcentrationRisk: number;
};
