import Papa from "papaparse";
import { z } from "zod";
import type { RevenueEvent, SubscriptionRecord } from "@/lib/types";
import { parseCents } from "@/lib/bank/csv";

const substackSubscriberSchema = z.object({
  email_hash: z.string().min(1),
  status: z.string().min(1),
  type: z.string().optional(),
  monthly_amount: z.coerce.number().default(0),
  subscribed_at: z.string().optional(),
});

export function parseSubstackSubscriberCsv(csv: string) {
  const parsed = Papa.parse<Record<string, string>>(csv, {
    header: true,
    skipEmptyLines: true,
  });

  if (parsed.errors.length > 0) {
    throw new Error(parsed.errors.map((error) => error.message).join("; "));
  }

  return parsed.data.map((row) => {
    const normalized = Object.fromEntries(
      Object.entries(row).map(([key, value]) => [
        key.trim().toLowerCase().replace(/\s+/g, "_"),
        value,
      ]),
    );
    return substackSubscriberSchema.parse(normalized);
  });
}

export function normalizeSubstackExpectedRevenue(
  row: z.infer<typeof substackSubscriberSchema>,
): RevenueEvent {
  return {
    id: `substack_expected_${row.email_hash}`,
    source: "substack",
    sourceId: row.email_hash,
    eventType: "subscription",
    recognitionBasis: "expected",
    occurredAt: row.subscribed_at ?? new Date(0).toISOString(),
    currency: "USD",
    amountCents: parseCents(row.monthly_amount),
    customerRef: `substack:${row.email_hash}`,
    metadata: {
      status: row.status,
      type: row.type ?? null,
    },
  };
}

export function normalizeSubstackSubscription(
  row: z.infer<typeof substackSubscriberSchema>,
): SubscriptionRecord {
  return {
    id: `substack_subscription_${row.email_hash}`,
    source: "substack",
    sourceId: row.email_hash,
    status: row.status.toLowerCase() === "paid" ? "active" : "unknown",
    customerRef: `substack:${row.email_hash}`,
    amountCents: parseCents(row.monthly_amount),
    currency: "USD",
    interval: "month",
    startedAt: row.subscribed_at,
  };
}
