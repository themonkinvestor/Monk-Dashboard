import Papa from "papaparse";
import { z } from "zod";
import type { BankTransaction } from "@/lib/types";

const bankCsvRowSchema = z.object({
  date: z.string().min(1),
  description: z.string().min(1),
  amount: z.coerce.number(),
  currency: z.string().default("USD"),
  category: z.string().optional(),
  source_tag: z.string().optional(),
});

export type BankCsvRow = z.infer<typeof bankCsvRowSchema>;

export function parseCents(amount: number | string) {
  return Math.round(Number(amount) * 100);
}

export function createBankTransactionDedupeKey(input: {
  postedAt: string;
  description: string;
  amountCents: number;
}) {
  const normalizedDescription = input.description
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  return [
    input.postedAt.slice(0, 10),
    normalizedDescription,
    input.amountCents,
  ].join("|");
}

export function normalizeBankCsvRow(
  row: BankCsvRow,
  index: number,
): BankTransaction {
  const amountCents = parseCents(row.amount);
  const type =
    amountCents > 0 ? "deposit" : amountCents < 0 ? "expense" : "unknown";
  const dedupeKey = createBankTransactionDedupeKey({
    postedAt: row.date,
    description: row.description,
    amountCents,
  });

  return {
    id: `bank_csv_${index}_${dedupeKey}`,
    sourceId: dedupeKey,
    postedAt: row.date,
    description: row.description,
    amountCents,
    currency: row.currency || "USD",
    type,
    category: row.category,
    sourceTag: row.source_tag as BankTransaction["sourceTag"],
    dedupeKey,
    needsReview: !row.category || type === "unknown",
  };
}

export function parseBankCsv(csv: string) {
  const parsed = Papa.parse<Record<string, string>>(csv, {
    header: true,
    skipEmptyLines: true,
  });

  if (parsed.errors.length > 0) {
    throw new Error(parsed.errors.map((error) => error.message).join("; "));
  }

  return parsed.data.map((row, index) => {
    const normalizedKeys = Object.fromEntries(
      Object.entries(row).map(([key, value]) => [
        key.trim().toLowerCase().replace(/\s+/g, "_"),
        value,
      ]),
    );
    return normalizeBankCsvRow(bankCsvRowSchema.parse(normalizedKeys), index);
  });
}

export function findDuplicateBankTransactions(transactions: BankTransaction[]) {
  const seen = new Set<string>();
  const duplicates: BankTransaction[] = [];

  for (const transaction of transactions) {
    if (seen.has(transaction.dedupeKey)) {
      duplicates.push(transaction);
    } else {
      seen.add(transaction.dedupeKey);
    }
  }

  return duplicates;
}
