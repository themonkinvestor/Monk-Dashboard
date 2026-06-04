import type {
  BankTransaction,
  RecognitionBasis,
  ReconciliationMatch,
  RevenueEvent,
  RevenueSource,
  SubscriptionRecord,
} from "@/lib/types";

export type RevenueSummary = {
  grossActualRevenueCents: number;
  netActualRevenueCents: number;
  expectedRevenueCents: number;
  reconciledRevenueCents: number;
  unreconciledRevenueCents: number;
};

export function isRecognizedRevenue(event: RevenueEvent) {
  return (
    event.recognitionBasis === "actual" &&
    event.eventType !== "payout" &&
    event.eventType !== "bank_deposit"
  );
}

export function isExpectedRevenue(event: RevenueEvent) {
  return event.recognitionBasis === "expected";
}

export function assertRevenueBasis(
  source: RevenueSource,
  basis: RecognitionBasis,
) {
  if ((source === "patreon" || source === "substack") && basis === "actual") {
    throw new Error(
      `${source} revenue must remain expected until a bank deposit is reconciled.`,
    );
  }
}

export function calculateGrossActualRevenueCents(events: RevenueEvent[]) {
  return events
    .filter(isRecognizedRevenue)
    .filter((event) => event.amountCents > 0)
    .filter((event) => event.eventType !== "fee" && event.eventType !== "refund")
    .reduce((sum, event) => sum + event.amountCents, 0);
}

export function calculateNetActualRevenueCents(events: RevenueEvent[]) {
  return events.filter(isRecognizedRevenue).reduce((sum, event) => {
    return sum + event.amountCents - (event.feeCents ?? 0);
  }, 0);
}

export function calculateExpectedRevenueCents(events: RevenueEvent[]) {
  return events
    .filter(isExpectedRevenue)
    .reduce((sum, event) => sum + event.amountCents, 0);
}

export function calculateReconciledRevenueCents(
  matches: ReconciliationMatch[],
) {
  return matches
    .filter((match) => match.status === "matched")
    .reduce((sum, match) => sum + match.amountCents, 0);
}

export function calculateReconciledExpectedRevenueCents(
  events: RevenueEvent[],
  matches: ReconciliationMatch[],
) {
  const expectedEventIds = new Set(
    events.filter(isExpectedRevenue).map((event) => event.id),
  );

  return matches
    .filter((match) => match.status === "matched")
    .filter((match) =>
      match.revenueEventIds.some((eventId) => expectedEventIds.has(eventId)),
    )
    .reduce((sum, match) => sum + match.amountCents, 0);
}

export function calculateRevenueSummary(
  events: RevenueEvent[],
  matches: ReconciliationMatch[] = [],
): RevenueSummary {
  const expectedRevenueCents = calculateExpectedRevenueCents(events);
  const reconciledRevenueCents = calculateReconciledRevenueCents(matches);
  const reconciledExpectedRevenueCents = calculateReconciledExpectedRevenueCents(
    events,
    matches,
  );

  return {
    grossActualRevenueCents: calculateGrossActualRevenueCents(events),
    netActualRevenueCents: calculateNetActualRevenueCents(events),
    expectedRevenueCents,
    reconciledRevenueCents,
    unreconciledRevenueCents: Math.max(
      expectedRevenueCents - reconciledExpectedRevenueCents,
      0,
    ),
  };
}

export function calculateMrrCents(subscriptions: SubscriptionRecord[]) {
  return subscriptions
    .filter((subscription) => subscription.status === "active")
    .reduce((sum, subscription) => {
      if (subscription.interval === "month") {
        return sum + subscription.amountCents;
      }

      if (subscription.interval === "year") {
        return sum + Math.round(subscription.amountCents / 12);
      }

      return sum;
    }, 0);
}

export function calculateArrCents(subscriptions: SubscriptionRecord[]) {
  return calculateMrrCents(subscriptions) * 12;
}

export function calculateGrowthRate(current: number, previous: number) {
  if (previous === 0) {
    return current === 0 ? 0 : 1;
  }

  return (current - previous) / previous;
}

export function calculateArpuCents(
  revenueCents: number,
  activePaidSubscribers: number,
) {
  if (activePaidSubscribers <= 0) {
    return 0;
  }

  return Math.round(revenueCents / activePaidSubscribers);
}

export function calculateRefundRate(events: RevenueEvent[]) {
  const gross = calculateGrossActualRevenueCents(events);
  if (gross === 0) {
    return 0;
  }

  const refunds = events
    .filter((event) => event.eventType === "refund")
    .reduce((sum, event) => sum + Math.abs(event.amountCents), 0);

  return refunds / gross;
}

export function calculateAverageOrderValueCents(
  grossRevenueCents: number,
  orderCount: number,
) {
  if (orderCount <= 0) {
    return 0;
  }

  return Math.round(grossRevenueCents / orderCount);
}

export function calculateExpensesCents(transactions: BankTransaction[]) {
  return transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + Math.abs(transaction.amountCents), 0);
}

export function calculateNetProfitCents(
  actualRevenueCents: number,
  expenseCents: number,
) {
  return actualRevenueCents - expenseCents;
}

export function calculateProfitMargin(
  netProfitCents: number,
  actualRevenueCents: number,
) {
  if (actualRevenueCents === 0) {
    return 0;
  }

  return netProfitCents / actualRevenueCents;
}

export function calculatePlatformConcentrationRisk(
  revenueBySourceCents: Partial<Record<RevenueSource, number>>,
) {
  const amounts = Object.values(revenueBySourceCents).filter(
    (amount): amount is number => typeof amount === "number" && amount > 0,
  );
  const total = amounts.reduce((sum, amount) => sum + amount, 0);

  if (total === 0) {
    return 0;
  }

  return Math.max(...amounts) / total;
}

export function calculateEngagementRate(
  engagementCount: number,
  impressions: number,
) {
  if (impressions <= 0) {
    return 0;
  }

  return engagementCount / impressions;
}

export function calculateCtr(linkClicks: number, impressions: number) {
  if (impressions <= 0) {
    return 0;
  }

  return linkClicks / impressions;
}
