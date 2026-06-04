import type { RevenueEvent } from "@/lib/types";

export function explainRevenueRecognition(event: RevenueEvent) {
  if (event.source === "stripe" && event.eventType === "payout") {
    return "Stripe payouts reconcile cash movement only and must not create revenue.";
  }

  if (event.source === "patreon" && event.recognitionBasis === "expected") {
    return "Patreon member values are expected revenue until matched to a bank deposit.";
  }

  if (event.source === "substack" && event.recognitionBasis === "expected") {
    return "Substack paid subscriber values are expected revenue until matched to a bank deposit.";
  }

  if (event.recognitionBasis === "actual") {
    return "Actual revenue is recognized from payment events or reconciled deposits.";
  }

  return "This event is not counted as actual revenue.";
}
