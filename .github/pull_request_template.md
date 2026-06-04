## Summary

- 

## Affected Areas

- [ ] Dashboard UI
- [ ] Metrics
- [ ] Bank imports / reconciliation
- [ ] Connectors
- [ ] Audience / attribution
- [ ] Supabase schema / RLS
- [ ] Security / auth
- [ ] Docs only

## Security Check

- [ ] No secrets, tokens, or `.env.local` committed
- [ ] No live exports or customer-identifying data committed
- [ ] Service-role access remains server-only
- [ ] RLS/auth implications reviewed

## Revenue Recognition Check

- [ ] Stripe payouts do not count as revenue
- [ ] Patreon/Substack remain expected until bank reconciliation
- [ ] Unknown bank transactions surface for review
- [ ] Audience metrics are not counted as revenue without attribution evidence

## Tests

- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm test`
- [ ] `npm run build`

## Notes for Reviewer

- 
