# MVP Architecture Plan

## Objective

Monk Dashboard is a private local-first business intelligence dashboard for a
media, investing, and education business. The MVP foundation prepares the repo
for accurate financial reporting, platform analytics, attribution, and parallel
agent development without exposing live data.

## Dashboard Areas

The app supports these tabs as first-class dashboard views:

- Executive
- Revenue
- Subscribers
- Audience
- Content
- Funnel
- Product
- Financial
- Bank/Reconciliation
- Insights/Risks

## MVP Deliverables

- Local Next.js App Router scaffold.
- Supabase local development schema and RLS plan.
- Connector scaffolds for Stripe, Patreon, Meta, Substack, audience CSVs, and
  bank CSVs.
- Revenue recognition rules that separate actual, expected, and reconciliation
  records.
- Fake sample data and tests for core accounting and import behavior.
- Documentation for local setup, security, future deployment, account setup, API
  setup, and parallel branch ownership.

## Non-Goals

- No production deployment during MVP.
- No live API sync by default.
- No bank login credentials, credential storage, or screen scraping.
- No live financial exports, customer emails, OAuth tokens, or database snapshots
  in Git.

## Implementation Phases

1. Foundation: scaffold app, docs, types, migration, mock samples, and tests.
2. Schema and metrics: finalize migrations and metric calculations.
3. Bank reconciliation: import review, matching, dedupe, and unknown queues.
4. Connectors and imports: local Stripe, Patreon, Substack, Meta, and CSV flows.
5. Dashboard UI: replace mock values with local database-backed views.
6. Security and auth: Supabase Auth, admin allowlist, RLS tests, and hardening.
7. QA and docs: acceptance tests, checklists, and deployment-readiness review.
