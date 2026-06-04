# Meta API Setup

## Purpose

Meta integration supports Facebook Pages and Instagram Business/Creator analytics:

- audience growth
- engagement
- reach
- impressions
- profile visits
- link clicks
- post and media analytics
- campaign attribution

## Architecture

- Use the official Meta Graph API.
- Assume Instagram is connected as a Business or Creator account linked to a
  Facebook Page.
- Store tokens locally in `.env.local` during MVP.
- Import manual CSV snapshots when API access is unavailable.
- Never count Meta audience metrics as revenue without attribution evidence.

## Environment Variables

- `META_APP_ID`
- `META_APP_SECRET`
- `META_ACCESS_TOKEN`
- `FACEBOOK_PAGE_ID`
- `INSTAGRAM_BUSINESS_ID`

## Setup Checklist

1. Create a Meta developer app.
2. Add Facebook Login or the relevant business integration product.
3. Connect the target Facebook Page.
4. Confirm Instagram Business/Creator account linkage.
5. Generate a local access token for development.
6. Test Page insights and Instagram insights in Graph API Explorer.
7. Document token expiration and refresh requirements.
8. Use CSV fallback until permissions are approved and stable.

## Permission Planning

Verify current names in Meta docs before production. Planning candidates include:

- `pages_show_list`
- `pages_read_engagement`
- `instagram_basic` or the current Instagram business basic scope
- `instagram_manage_insights` or the current Instagram business insights scope
- `business_management` only if needed for Business Manager linkage

Do not request publishing, messaging, or ads permissions for the MVP analytics
scope unless a future feature requires them.

## Rate Limits And Expiration

- Log sync windows and cursors.
- Back off on rate-limit errors.
- Store token expiration metadata.
- Surface sync failures in `connector_sync_runs`.
