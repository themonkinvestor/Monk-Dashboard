import type {
  BankTransaction,
  ReconciliationMatch,
  RevenueEvent,
} from "@/lib/types";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export function isStripePayoutRevenue(event: RevenueEvent) {
  return event.source === "stripe" && event.eventType === "payout";
}

export function candidateMatchReason(
  transaction: BankTransaction,
  event: RevenueEvent,
  dateWindowDays = 5,
) {
  if (transaction.type !== "deposit") {
    return null;
  }

  if (isStripePayoutRevenue(event)) {
    return null;
  }

  if (
    event.recognitionBasis === "reconciliation_only" ||
    event.eventType === "bank_deposit"
  ) {
    return null;
  }

  const eventDate = new Date(event.occurredAt).getTime();
  const bankDate = new Date(transaction.postedAt).getTime();
  const dayDelta = Math.abs(bankDate - eventDate) / DAY_IN_MS;

  if (dayDelta > dateWindowDays) {
    return null;
  }

  if (transaction.amountCents === event.amountCents) {
    return "Exact amount and date-window match.";
  }

  const absoluteDelta = Math.abs(transaction.amountCents - event.amountCents);
  if (absoluteDelta <= 200) {
    return "Near amount match within fee tolerance and date window.";
  }

  return null;
}

export function matchBankTransactionToRevenueEvents(
  transaction: BankTransaction,
  events: RevenueEvent[],
): ReconciliationMatch[] {
  return events.flatMap((event) => {
    const reason = candidateMatchReason(transaction, event);
    if (!reason) {
      return [];
    }

    return {
      id: `match_${transaction.id}_${event.id}`,
      bankTransactionId: transaction.id,
      revenueEventIds: [event.id],
      status: "candidate",
      amountCents: Math.min(transaction.amountCents, event.amountCents),
      confidence: transaction.amountCents === event.amountCents ? 0.95 : 0.75,
      reason,
    } satisfies ReconciliationMatch;
  });
}

export function surfaceUnknownBankTransactions(
  transactions: BankTransaction[],
  matches: ReconciliationMatch[],
) {
  const matchedIds = new Set(
    matches
      .filter((match) => match.status === "matched")
      .map((match) => match.bankTransactionId),
  );

  return transactions.filter((transaction) => {
    return transaction.needsReview || !matchedIds.has(transaction.id);
  });
}
