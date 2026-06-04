import type { RevenueEvent, SubscriptionRecord } from "@/lib/types";

type PatreonMemberLike = {
  id: string;
  patron_status?: "active_patron" | "declined_patron" | "former_patron" | null;
  full_name?: string | null;
  currently_entitled_amount_cents?: number | null;
  pledge_relationship_start?: string | null;
  last_charge_date?: string | null;
  campaign_lifetime_support_cents?: number | null;
  tier?: {
    id: string;
    title: string;
    amount_cents?: number | null;
  } | null;
};

export function normalizePatreonExpectedRevenue(
  member: PatreonMemberLike,
): RevenueEvent {
  const amountCents =
    member.currently_entitled_amount_cents ?? member.tier?.amount_cents ?? 0;

  return {
    id: `patreon_expected_${member.id}`,
    source: "patreon",
    sourceId: member.id,
    eventType: "pledge",
    recognitionBasis: "expected",
    occurredAt:
      member.last_charge_date ??
      member.pledge_relationship_start ??
      new Date(0).toISOString(),
    currency: "USD",
    amountCents,
    customerRef: `patreon:${member.id}`,
    metadata: {
      patronStatus: member.patron_status ?? "unknown",
      tierId: member.tier?.id ?? null,
      tierTitle: member.tier?.title ?? null,
    },
  };
}

export function normalizePatreonSubscription(
  member: PatreonMemberLike,
): SubscriptionRecord {
  const amountCents =
    member.currently_entitled_amount_cents ?? member.tier?.amount_cents ?? 0;

  return {
    id: `patreon_subscription_${member.id}`,
    source: "patreon",
    sourceId: member.id,
    status: member.patron_status === "active_patron" ? "active" : "canceled",
    customerRef: `patreon:${member.id}`,
    tierName: member.tier?.title ?? undefined,
    amountCents,
    currency: "USD",
    interval: "month",
    startedAt: member.pledge_relationship_start ?? undefined,
  };
}
