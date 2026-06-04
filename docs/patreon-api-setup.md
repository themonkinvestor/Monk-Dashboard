# Patreon API Setup

## Purpose

Patreon integration supports:

- active patrons
- membership tiers
- cancellations
- pledge changes
- membership growth
- expected Patreon revenue
- patron analytics

## Revenue Rule

Patreon platform revenue is expected revenue. Actual Patreon revenue exists only
after a bank deposit is matched and reconciled.

## OAuth Architecture

- Use Patreon API v2 OAuth.
- Request only scopes needed for campaign and member data.
- Store local access and refresh tokens in `.env.local` during MVP.
- Track refresh attempts without logging token values.
- Use CSV fallback when OAuth is not connected.

## Environment Variables

- `PATREON_CLIENT_ID`
- `PATREON_CLIENT_SECRET`
- `PATREON_ACCESS_TOKEN`
- `PATREON_REFRESH_TOKEN`

## Scope Planning

Patreon API v2 uses granular scopes. Planning candidates:

- `identity`
- `identity[email]` only if email is truly needed and safely handled
- `campaigns`
- `campaigns.members`
- `campaigns.members[email]` only if needed for matching and hashed immediately
- `w:campaigns.webhook` later for webhook management

## Sync Plan

1. Fetch campaigns.
2. Fetch campaign members with explicit `fields` and `include` parameters.
3. Normalize `patron_status`, tier, amount, and charge timestamps.
4. Store active/inactive state and expected revenue.
5. Match Patreon deposits from bank CSV to convert expected values into actual
   cash reporting.

## Future Webhooks

Plan for member create/update/delete and pledge create/update/delete events after
deployment. Webhook secrets must be stored as production secrets, not in Git.
