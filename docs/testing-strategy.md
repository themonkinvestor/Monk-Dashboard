# Testing Strategy

## Unit Tests

- Metrics formulas.
- Stripe payout non-double-counting.
- Patreon and Substack expected revenue handling.
- Bank CSV validation and dedupe keys.
- Reconciliation matching and unknown transaction queue.
- Audience CSV parsing.
- Attribution evidence requirements.

## Integration Tests Later

- Supabase migration smoke tests.
- Auth and RLS policy tests.
- Import batch persistence.
- Connector sync run logging.

## Acceptance Checks

- App boots locally.
- Tests run.
- Migrations exist.
- `.env.example` contains placeholders only.
- Live-data paths are ignored.
- Docs exist.
- Dashboard tab set is complete.
