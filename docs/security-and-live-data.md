# Security And Live Data

## Never Commit

- API keys
- OAuth access tokens
- OAuth refresh tokens
- `.env.local`
- customer emails
- bank exports
- financial exports
- Stripe exports
- Patreon exports
- Substack exports
- Meta exports
- audience exports
- live database snapshots

## Local Secrets

- Store local secrets in `.env.local`.
- Keep `.env.example` placeholders fake.
- Rotate any token that is accidentally pasted into a tracked file.
- Use test-mode keys for local connector work whenever possible.

## OAuth Token Handling

- Patreon and Meta token flows should store tokens locally during MVP.
- Access tokens should be short-lived when provider support allows.
- Refresh tokens must be treated as secrets.
- Future production should encrypt refresh tokens at rest and log refresh events
  without logging token values.

## Supabase Auth And RLS Plan

- Use Supabase Auth for dashboard access.
- Use `ADMIN_EMAIL_ALLOWLIST` for initial admin bootstrap.
- Enable RLS on all business data tables.
- Allow authenticated admin users to read/write MVP business data.
- Keep service-role operations in server-only connector/sync code.
- Deny unauthenticated reads to financial and customer-linked tables.

## Connector Permissions

Request only the scopes needed for analytics, members, payments, and webhook
support. Do not request publishing or ad-management permissions unless a future
feature explicitly needs them.
