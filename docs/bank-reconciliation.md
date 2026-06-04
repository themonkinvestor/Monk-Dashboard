# Bank Reconciliation Architecture

## MVP Source

Bank data starts with CSV imports only.

No bank login credentials, credential storage, or screen scraping are allowed in
the MVP.

## Bank Transaction Model

Each transaction stores:

- posted date
- description
- amount
- currency
- transaction type
- category
- source tag
- deterministic dedupe key
- review status

## Matching Strategy

1. Normalize bank CSV rows.
2. Generate dedupe keys from posted date, normalized description, and amount.
3. Exclude Stripe payouts from revenue recognition.
4. Candidate-match deposits to expected or actual revenue events by amount and
   date window.
5. Mark uncertain matches for review.
6. Surface unmatched or uncategorized transactions in the review queue.

## Unknown Transactions

Unknown transactions must remain visible until categorized. They should never be
silently excluded from financial health views.
