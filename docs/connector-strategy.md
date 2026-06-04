# Connector Strategy

## Common Connector Pattern

Every connector should implement:

- lazy client/config initialization
- source API or CSV parsing
- row validation
- normalization into shared domain types
- sync/import run logging
- no secrets at module scope
- tests for revenue recognition and normalization rules

## Source-Specific Defaults

- Stripe: official SDK, test mode locally, webhook-ready route, payouts are
  reconciliation only.
- Patreon: OAuth v2, token refresh planning, member/tier sync, CSV fallback,
  expected revenue only until bank match.
- Meta: Graph API, Page and Instagram Business/Creator insights, CSV fallback,
  attribution only.
- Substack: CSV first, future API placeholder, expected revenue only until bank
  match.
- Bank: CSV first, no login credentials, no scraping, dedupe and review queues.

## Future Scheduling

Local manual syncs come first. Future scheduled sync workers can run through
Vercel Cron or another trusted scheduler after secrets, RLS, and audit logging
are hardened.
