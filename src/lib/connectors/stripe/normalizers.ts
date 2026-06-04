import type { RevenueEvent } from "@/lib/types";

type StripeMoneyLike = {
  id: string;
  amount: number;
  currency?: string | null;
  created: number;
  metadata?: Record<string, string>;
};

type StripeChargeLike = StripeMoneyLike & {
  balance_transaction?: string | null;
  customer?: string | null;
  payment_intent?: string | null;
  refunded?: boolean;
};

type StripeInvoiceLike = StripeMoneyLike & {
  customer?: string | null;
  subscription?: string | null;
};

type StripeRefundLike = StripeMoneyLike & {
  charge?: string | null;
};

type StripePayoutLike = StripeMoneyLike & {
  arrival_date?: number;
};

function fromUnixSeconds(seconds: number) {
  return new Date(seconds * 1000).toISOString();
}

export function normalizeStripeCharge(charge: StripeChargeLike): RevenueEvent {
  return {
    id: `stripe_charge_${charge.id}`,
    source: "stripe",
    sourceId: charge.id,
    eventType: "charge",
    recognitionBasis: "actual",
    occurredAt: fromUnixSeconds(charge.created),
    currency: (charge.currency ?? "usd").toUpperCase(),
    amountCents: charge.amount,
    customerRef: charge.customer ?? undefined,
    metadata: {
      paymentIntent: charge.payment_intent ?? null,
      balanceTransaction: charge.balance_transaction ?? null,
      refunded: charge.refunded ?? false,
      ...charge.metadata,
    },
  };
}

export function normalizeStripeInvoice(invoice: StripeInvoiceLike): RevenueEvent {
  return {
    id: `stripe_invoice_${invoice.id}`,
    source: "stripe",
    sourceId: invoice.id,
    eventType: "invoice",
    recognitionBasis: "actual",
    occurredAt: fromUnixSeconds(invoice.created),
    currency: (invoice.currency ?? "usd").toUpperCase(),
    amountCents: invoice.amount,
    customerRef: invoice.customer ?? undefined,
    metadata: {
      subscription: invoice.subscription ?? null,
      ...invoice.metadata,
    },
  };
}

export function normalizeStripeRefund(refund: StripeRefundLike): RevenueEvent {
  return {
    id: `stripe_refund_${refund.id}`,
    source: "stripe",
    sourceId: refund.id,
    eventType: "refund",
    recognitionBasis: "actual",
    occurredAt: fromUnixSeconds(refund.created),
    currency: (refund.currency ?? "usd").toUpperCase(),
    amountCents: -Math.abs(refund.amount),
    metadata: {
      charge: refund.charge ?? null,
      ...refund.metadata,
    },
  };
}

export function normalizeStripeFee(input: StripeMoneyLike): RevenueEvent {
  return {
    id: `stripe_fee_${input.id}`,
    source: "stripe",
    sourceId: input.id,
    eventType: "fee",
    recognitionBasis: "actual",
    occurredAt: fromUnixSeconds(input.created),
    currency: (input.currency ?? "usd").toUpperCase(),
    amountCents: -Math.abs(input.amount),
    metadata: input.metadata,
  };
}

export function normalizeStripePayout(payout: StripePayoutLike): RevenueEvent {
  return {
    id: `stripe_payout_${payout.id}`,
    source: "stripe",
    sourceId: payout.id,
    eventType: "payout",
    recognitionBasis: "reconciliation_only",
    occurredAt: fromUnixSeconds(payout.arrival_date ?? payout.created),
    currency: (payout.currency ?? "usd").toUpperCase(),
    amountCents: payout.amount,
    metadata: {
      ...payout.metadata,
      revenueRule: "reconciliation_only_never_revenue",
    },
  };
}
