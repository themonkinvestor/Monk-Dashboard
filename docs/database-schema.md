# Database Schema Planning

The initial migration is in
`supabase/migrations/20260528190000_mvp_foundation.sql`.

## Core Tables

- `profiles` - Supabase Auth profile and role.
- `data_sources` - registered source systems and connector status.
- `products` - normalized offerings across platforms.
- `customer_refs` - hashed customer references, not raw emails.
- `subscriptions` - active, canceled, paused, and unknown subscriber states.
- `revenue_events` - actual, expected, and reconciliation-only revenue events.
- `bank_transactions` - cash movement, expenses, dedupe, and review state.
- `reconciliation_matches` - candidate and approved bank/revenue matches.
- `import_batches` - CSV import audit records.
- `connector_sync_runs` - connector sync audit records.
- `audience_snapshots` - platform-level audience metrics.
- `content_metrics` - post/media/content performance.
- `campaigns` - campaign and UTM metadata.
- `attribution_touchpoints` - evidence linking audience activity to conversion.
- `funnel_events` - funnel steps before conversion.
- `expenses` - expense reporting linked to bank transactions when possible.
- `manual_adjustments` - reviewed manual accounting adjustments.
- `insight_flags` - warnings, risks, and attention items.

## RLS Planning

- RLS is enabled on every table.
- Authenticated admins can manage MVP data.
- Unauthenticated users receive no table access.
- Service-role keys are server-only for future sync jobs.

## PII Strategy

- Store `customer_hash` or provider IDs, not customer emails.
- Keep raw exports out of Git.
- Build future deletion workflows around `customer_refs`.
