import { describe, expect, it } from "vitest";
import { normalizePatreonExpectedRevenue } from "@/lib/connectors/patreon";
import {
  normalizeSubstackExpectedRevenue,
  parseSubstackSubscriberCsv,
} from "@/lib/connectors/substack";

describe("Patreon and Substack expected revenue", () => {
  it("normalizes Patreon members as expected revenue", () => {
    const event = normalizePatreonExpectedRevenue({
      id: "member_mock",
      patron_status: "active_patron",
      currently_entitled_amount_cents: 2500,
      last_charge_date: "2026-05-01T00:00:00Z",
    });

    expect(event.source).toBe("patreon");
    expect(event.recognitionBasis).toBe("expected");
    expect(event.amountCents).toBe(2500);
  });

  it("parses Substack subscribers without customer emails", () => {
    const rows = parseSubstackSubscriberCsv(
      "email_hash,status,type,monthly_amount,subscribed_at\nhash_mock,paid,monthly,12,2026-05-01T00:00:00Z\n",
    );
    const event = normalizeSubstackExpectedRevenue(rows[0]);

    expect(event.source).toBe("substack");
    expect(event.recognitionBasis).toBe("expected");
    expect(event.customerRef).toBe("substack:hash_mock");
    expect(event.amountCents).toBe(1200);
  });
});
