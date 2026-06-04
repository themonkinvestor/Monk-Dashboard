# Parallel Agents

## Branch Workflow

- `agent/scaffold-foundation` - initial foundation and documentation.
- `agent/schema-metrics` - Supabase schema, metrics formulas, and tests.
- `agent/bank-reconciliation` - bank CSV import, duplicate detection, matching,
  unknown review queue, and reconciliation tests.
- `agent/connectors-imports` - Stripe, Patreon, Substack, Meta, and audience
  connector/import logic.
- `agent/audience-content` - audience snapshots, content metrics, and attribution
  models.
- `agent/dashboard-ui` - dashboard layouts, tabs, filters, charts, and states.
- `agent/auth-security-local` - Supabase Auth, admin allowlist, local session
  handling, and RLS verification.
- `agent/qa-docs` - acceptance testing, docs polish, and readiness checklist.

## Ownership Rules

- Avoid editing files owned by another active branch unless coordinating first.
- Keep PRs small enough for targeted review.
- Add tests in the same branch as the behavior being changed.
- Rebase or merge from the foundation branch before building feature branches.

## Ready Checklist

- Branch names are defined.
- File ownership is documented.
- CODEOWNERS placeholders exist.
- PR template includes security and revenue-recognition checks.
- Shared domain types are available in `src/lib/types.ts`.
- Mock samples exist in `samples/`.
