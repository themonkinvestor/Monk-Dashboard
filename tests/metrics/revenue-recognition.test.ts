import { describe, expect, it } from "vitest";
import {
  assertRevenueBasis,
  calculateArrCents,
  calculateMrrCents,
  calculatePlatformConcentrationRisk,
  calculateRevenueSummary,
} from "@/lib/metrics";
import type { ReconciliationMatch, RevenueEvent, SubscriptionRecord } from "@/lib/types";

const events: RevenueEvent[] = [
  {
    id: "charge_1",
    source: "stripe",
    sourceId: "ch_1",
    eventType: "charge",
    recognitionBasis: "actual",
    occurredAt: "2026-05-01T00:00:00Z",
    currency: "USD",
    amountCents: 10000,
    feeCents: 320,
  },
  {
    id: "refund_1",
    source: "stripe",
    sourceId: "re_1",
    eventType: "refund",
    recognitionBasis: "actual",
    occurredAt: "2026-05-02T00:00:00Z",
    currency: "USD",
    amountCents: -2500,
  },
  {
    id: "payout_1",
    source: "stripe",
    sourceId: "po_1",
    eventType: "payout",
    recognitionBasis: "reconciliation_only",
    occurredAt: "2026-05-03T00:00:00Z",
    currency: "USD",
    amountCents: 7180,
  },
  {
    id: "patreon_expected_1",
    source: "patreon",
    sourceId: "member_1",
    eventType: "pledge",
    recognitionBasis: "expected",
    occurredAt: "2026-05-04T00:00:00Z",
    currency: "USD",
    amountCents: 2500,
  },
  {
    id: "substack_expected_1",
    source: "substack",
    sourceId: "subscriber_1",
    eventType: "subscription",
    recognitionBasis: "expected",
    occurredAt: "2026-05-05T00:00:00Z",
    currency: "USD",
    amountCents: 1200,
  },
];

describe("revenue recognition formulas", () => {
  it("keeps Stripe payouts out of actual revenue", () => {
    const summary = calculateRevenueSummary(events);

    expect(summary.grossActualRevenueCents).toBe(10000);
    expect(summary.netActualRevenueCents).toBe(7180);
    expect(summary.expectedRevenueCents).toBe(3700);
  });

  it("tracks reconciled and unreconciled expected revenue", () => {
    const matches: ReconciliationMatch[] = [
      {
        id: "match_1",
        bankTransactionId: "bank_1",
        revenueEventIds: ["patreon_expected_1"],
        status: "matched",
        amountCents: 2500,
        confidence: 0.95,
        reason: "Mock Patreon deposit matched.",
      },
    ];

    const summary = calculateRevenueSummary(events, matches);

    expect(summary.reconciledRevenueCents).toBe(2500);
    expect(summary.unreconciledRevenueCents).toBe(1200);
  });

  it("blocks actual Patreon or Substack platform revenue before bank match", () => {
    expect(() => assertRevenueBasis("patreon", "actual")).toThrow(
      /must remain expected/,
    );
    expect(() => assertRevenueBasis("substack", "actual")).toThrow(
      /must remain expected/,
    );
  });

  it("calculates MRR, ARR, and concentration risk", () => {
    const subscriptions: SubscriptionRecord[] = [
      {
        id: "sub_1",
        source: "stripe",
        sourceId: "sub_1",
        status: "active",
        amountCents: 3000,
        currency: "USD",
        interval: "month",
      },
      {
        id: "sub_2",
        source: "substack",
        sourceId: "sub_2",
        status: "active",
        amountCents: 12000,
        currency: "USD",
        interval: "year",
      },
    ];

    expect(calculateMrrCents(subscriptions)).toBe(4000);
    expect(calculateArrCents(subscriptions)).toBe(48000);
    expect(
      calculatePlatformConcentrationRisk({
        stripe: 6000,
        patreon: 3000,
        substack: 1000,
      }),
    ).toBe(0.6);
  });
});
