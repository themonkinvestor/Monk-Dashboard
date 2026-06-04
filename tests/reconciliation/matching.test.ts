import { describe, expect, it } from "vitest";
import {
  matchBankTransactionToRevenueEvents,
  surfaceUnknownBankTransactions,
} from "@/lib/reconciliation/matching";
import type { BankTransaction, ReconciliationMatch, RevenueEvent } from "@/lib/types";

const bankDeposit: BankTransaction = {
  id: "bank_1",
  sourceId: "bank_1",
  postedAt: "2026-05-03T00:00:00Z",
  description: "Patreon deposit",
  amountCents: 2500,
  currency: "USD",
  type: "deposit",
  dedupeKey: "bank_1",
  needsReview: false,
};

const expectedPatreon: RevenueEvent = {
  id: "patreon_1",
  source: "patreon",
  sourceId: "member_1",
  eventType: "pledge",
  recognitionBasis: "expected",
  occurredAt: "2026-05-01T00:00:00Z",
  currency: "USD",
  amountCents: 2500,
};

const stripePayout: RevenueEvent = {
  id: "stripe_payout_1",
  source: "stripe",
  sourceId: "po_1",
  eventType: "payout",
  recognitionBasis: "reconciliation_only",
  occurredAt: "2026-05-01T00:00:00Z",
  currency: "USD",
  amountCents: 2500,
};

describe("reconciliation matching", () => {
  it("matches deposits to expected platform revenue", () => {
    const matches = matchBankTransactionToRevenueEvents(bankDeposit, [
      expectedPatreon,
    ]);

    expect(matches).toHaveLength(1);
    expect(matches[0].revenueEventIds).toEqual(["patreon_1"]);
  });

  it("does not match Stripe payouts as revenue", () => {
    const matches = matchBankTransactionToRevenueEvents(bankDeposit, [
      stripePayout,
    ]);

    expect(matches).toHaveLength(0);
  });

  it("surfaces unmatched or review-needed bank transactions", () => {
    const matches: ReconciliationMatch[] = [
      {
        id: "match_1",
        bankTransactionId: "bank_1",
        revenueEventIds: ["patreon_1"],
        status: "matched",
        amountCents: 2500,
        confidence: 0.95,
        reason: "Mock match",
      },
    ];

    const unknown = {
      ...bankDeposit,
      id: "bank_unknown",
      needsReview: true,
    };

    expect(surfaceUnknownBankTransactions([bankDeposit, unknown], matches)).toEqual([
      unknown,
    ]);
  });
});
