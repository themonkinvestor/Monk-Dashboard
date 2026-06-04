# Revenue Recognition

## Core Rules

- Stripe charges, invoices, payments, refunds, and fees are actual revenue
  inputs.
- Stripe payouts are reconciliation records only and must never increase revenue.
- Patreon member, pledge, and tier values are expected revenue until matched to a
  bank deposit.
- Substack paid subscriber values are expected revenue until matched to a bank
  deposit.
- Bank transactions are the source for cash received, expenses, duplicate
  prevention, and unknown transaction review.
- Audience metrics do not count as revenue without attribution evidence.

## Formulas

- Gross actual revenue: positive actual Stripe/payment/manual revenue before
  refunds and fees.
- Net actual revenue: actual recognized revenue minus refunds and fees.
- Expected revenue: Patreon and Substack platform values plus other expected
  records not yet reconciled.
- Reconciled revenue: matched bank deposits linked to revenue events.
- Unreconciled revenue: expected revenue minus matched deposits, floored at zero.
- MRR: active monthly subscriptions plus annual subscriptions divided by 12.
- ARR: MRR multiplied by 12.
- Revenue growth: `(current period revenue - previous period revenue) / previous
  period revenue`.
- ARPU: net actual revenue divided by active paid subscribers.
- LTV placeholder: ARPU divided by churn rate once churn history is stable.
- Refund rate: absolute refund amount divided by gross actual revenue.
- Average order value: gross actual revenue divided by order count.
- Net profit: actual recognized revenue minus actual expenses.
- Profit margin: net profit divided by actual recognized revenue.
- Burn rate: average monthly expenses over the selected period.
- Cash runway placeholder: cash balance divided by burn rate.
- Platform concentration risk: largest source revenue share divided by total
  revenue.
- Momentum score: blended growth score across revenue, subscribers, and audience.

## Reconciliation Examples

- A Stripe payout deposit should match Stripe payout/cash movement records, but
  the payout itself must not create a revenue event.
- A Patreon bank deposit converts related expected Patreon revenue into
  reconciled actual cash reporting.
- An unknown bank deposit remains in review until categorized and matched.
