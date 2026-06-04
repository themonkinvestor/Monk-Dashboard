import { describe, expect, it } from "vitest";
import {
  normalizeStripeCharge,
  normalizeStripePayout,
  normalizeStripeRefund,
} from "@/lib/connectors/stripe";

describe("Stripe normalizers", () => {
  it("normalizes charges as actual revenue", () => {
    const event = normalizeStripeCharge({
      id: "ch_mock",
      amount: 5000,
      currency: "usd",
      created: 1_779_000_000,
      customer: "cus_mock",
    });

    expect(event.source).toBe("stripe");
    expect(event.recognitionBasis).toBe("actual");
    expect(event.eventType).toBe("charge");
    expect(event.amountCents).toBe(5000);
  });

  it("normalizes refunds as negative actual revenue", () => {
    const event = normalizeStripeRefund({
      id: "re_mock",
      amount: 1200,
      currency: "usd",
      created: 1_779_000_000,
      charge: "ch_mock",
    });

    expect(event.eventType).toBe("refund");
    expect(event.amountCents).toBe(-1200);
  });

  it("normalizes payouts as reconciliation only", () => {
    const event = normalizeStripePayout({
      id: "po_mock",
      amount: 8800,
      currency: "usd",
      created: 1_779_000_000,
    });

    expect(event.eventType).toBe("payout");
    expect(event.recognitionBasis).toBe("reconciliation_only");
  });
});
