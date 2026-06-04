# Monk Dashboard

Local-first MVP foundation for Monk's private business intelligence dashboard.

The dashboard is designed to consolidate revenue, subscribers, audience growth,
financial health, attribution, reconciliation, product performance, funnel
conversion, content performance, and platform dependency risk.

## MVP Scope

- Runs locally with Next.js App Router, TypeScript, Supabase local development,
  Supabase Auth planning, RLS planning, CSV imports, typed connector scaffolds,
  and Vitest tests.
- Uses fake sample data in Git only.
- Does not deploy production infrastructure during MVP.
- Does not commit live data, secrets, customer emails, financial exports, or bank
  exports.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000/dashboard`.

Supabase local development is documented in
[`docs/local-setup.md`](docs/local-setup.md).

## Core Rule

Actual revenue and expected revenue are separate.

- Stripe charges, invoices, payments, refunds, and fees can affect actual
  revenue.
- Stripe payouts are reconciliation records only and never count as revenue.
- Patreon and Substack platform values are expected revenue until matched to a
  real bank deposit.
- Bank transactions are the source for real cash, expenses, duplicate review,
  and reconciliation.
- Audience metrics only influence revenue reporting when attribution evidence
  links them to a conversion.

## Repo Map

- `src/app` - App Router pages and API route scaffolds.
- `src/lib` - domain types, metrics, connectors, reconciliation, bank imports,
  auth, and security helpers.
- `supabase/migrations` - local schema and RLS planning migration.
- `docs` - architecture, setup, security, API, workflow, and parallel-agent docs.
- `samples` - synthetic mock CSVs only.
- `tests` - focused tests for revenue rules, imports, reconciliation, connectors,
  audience, and attribution.

## Safety

Use `.env.local` for local secrets. Keep live exports in ignored directories such
as `imports/live/`, `data/live/`, or provider-specific `*-exports/` folders.
