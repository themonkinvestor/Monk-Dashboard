import { describe, expect, it } from "vitest";
import {
  canAttributeAudienceToRevenue,
  hasAttributionEvidence,
} from "@/lib/attribution/rules";
import type { AttributionTouchpoint, RevenueEvent } from "@/lib/types";

const revenueEvent: RevenueEvent = {
  id: "revenue_1",
  source: "stripe",
  sourceId: "ch_1",
  eventType: "charge",
  recognitionBasis: "actual",
  occurredAt: "2026-05-01T00:00:00Z",
  currency: "USD",
  amountCents: 5000,
  customerRef: "cus_mock",
};

describe("attribution rules", () => {
  it("requires evidence before audience can connect to revenue", () => {
    const touchpoint: AttributionTouchpoint = {
      id: "touch_1",
      source: "instagram",
      occurredAt: "2026-05-01T00:00:00Z",
      customerRef: "cus_mock",
    };

    expect(hasAttributionEvidence(touchpoint)).toBe(false);
    expect(canAttributeAudienceToRevenue(touchpoint, revenueEvent)).toBe(false);
  });

  it("allows attribution with campaign evidence and matching customer", () => {
    const touchpoint: AttributionTouchpoint = {
      id: "touch_2",
      campaignId: "campaign_1",
      source: "instagram",
      occurredAt: "2026-05-01T00:00:00Z",
      customerRef: "cus_mock",
    };

    expect(hasAttributionEvidence(touchpoint)).toBe(true);
    expect(canAttributeAudienceToRevenue(touchpoint, revenueEvent)).toBe(true);
  });
});
