# Stripe Connector Plan

## Purpose

Stripe integration supports payments, subscriptions, invoices, products,
customers, payouts, refunds, fees, and reconciliation.

## Revenue Rule

- Charges, invoices, payments, refunds, and fees can affect actual revenue.
- Payouts are reconciliation records only.
- Payouts must never double-count revenue.

## Environment Variables

- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

## Local Architecture

- Initialize the Stripe SDK lazily with `getStripeClient`.
- Normalize Stripe objects into shared `RevenueEvent` records.
- Store payout records as `reconciliation_only`.
- Log connector sync runs.
- Use test-mode keys locally.

## Future Webhooks

The webhook route should verify the raw body with the `Stripe-Signature` header
and `STRIPE_WEBHOOK_SECRET`. For Next.js App Router, keep the raw request body
intact before calling Stripe webhook construction.
