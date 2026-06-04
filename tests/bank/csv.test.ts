import { describe, expect, it } from "vitest";
import {
  createBankTransactionDedupeKey,
  findDuplicateBankTransactions,
  parseBankCsv,
} from "@/lib/bank/csv";

describe("bank CSV import", () => {
  it("normalizes transactions and surfaces uncategorized deposits for review", () => {
    const transactions = parseBankCsv(
      "date,description,amount,currency,category,source_tag\n2026-05-01,Unknown deposit,650.00,USD,,unknown\n2026-05-02,Software,-79.00,USD,software,expense\n",
    );

    expect(transactions).toHaveLength(2);
    expect(transactions[0].type).toBe("deposit");
    expect(transactions[0].needsReview).toBe(true);
    expect(transactions[1].type).toBe("expense");
    expect(transactions[1].needsReview).toBe(false);
  });

  it("creates stable duplicate keys", () => {
    const key = createBankTransactionDedupeKey({
      postedAt: "2026-05-01",
      description: " Stripe   Payout ",
      amountCents: 812000,
    });

    expect(key).toBe("2026-05-01|stripe payout|812000");
  });

  it("detects duplicate bank transactions", () => {
    const transactions = parseBankCsv(
      "date,description,amount,currency,category,source_tag\n2026-05-01,Stripe payout,8120.00,USD,revenue,stripe\n2026-05-01,Stripe payout,8120.00,USD,revenue,stripe\n",
    );

    expect(findDuplicateBankTransactions(transactions)).toHaveLength(1);
  });
});
