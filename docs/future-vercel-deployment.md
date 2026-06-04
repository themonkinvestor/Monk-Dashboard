# Future Vercel Deployment

Deployment is intentionally out of scope for MVP. This repo should be ready for
future deployment without exposing live financial data today.

## Later Production Steps

1. Create Monk-owned Vercel account.
2. Create production Supabase project.
3. Configure production environment variables in Vercel only.
4. Run migrations against production Supabase after review.
5. Enable Supabase Auth providers and admin allowlist.
6. Configure webhook URLs for Stripe and future Patreon events.
7. Add GitHub Actions checks before merge.
8. Restrict public access and verify RLS policies before any live data sync.

## Production Hardening

- Use separate test and production Stripe keys.
- Store OAuth refresh tokens encrypted in the database or a managed secret store.
- Use Vercel Cron only after local sync jobs are proven.
- Never expose financial dashboards without authentication.
- Keep service-role keys server-only.
