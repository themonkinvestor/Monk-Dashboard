# Local-First Architecture Plan

## Principles

- The MVP runs locally and does not require deployment.
- Live data stays on the developer machine and outside Git.
- Secrets stay in `.env.local`.
- Supabase local development is the first database target.
- Future deployment should require configuration, not redesign.

## Runtime Shape

- Next.js App Router serves local dashboard and import screens.
- API route handlers provide health, import, sync, and webhook-ready namespaces.
- Supabase local Postgres stores normalized records.
- CSV importers are the first live-data path.
- Official API connectors are scaffolded but not auto-scheduled in MVP.

## Data Flow

1. Import CSVs or run local connector sync.
2. Validate and normalize source records.
3. Store source records and sync/import metadata.
4. Apply revenue recognition rules.
5. Match bank transactions to expected or actual revenue events.
6. Surface unknowns and risks in dashboard views.

## Deployment Readiness

The same boundaries support future Vercel and production Supabase:

- route handlers for webhooks and sync jobs
- server-only service-role access
- RLS policies
- environment-variable based secrets
- GitHub PR checks
