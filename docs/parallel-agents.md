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
- One repo only. Each Codex thread uses one branch and opens a PR back to `main`.
- No branch may commit live data, live exports, `.env.local`, OAuth tokens, API
  keys, bank files, customer emails, or production database snapshots.
- No branch deploys the MVP. Vercel and production Supabase work remains
  future-only until explicitly approved.

## File Boundaries

| Branch | Primary files | Avoid unless coordinated |
| --- | --- | --- |
| `agent/scaffold-foundation` | Root docs, repo policy files, session notes, foundation checklists | Feature implementation, schema rewrites, connector logic |
| `agent/schema-metrics` | `supabase/migrations/`, `src/lib/types.ts`, `src/lib/metrics/`, `tests/metrics/`, `docs/database-schema.md`, `docs/metrics-formulas.md` | Dashboard UI and connector API calls |
| `agent/auth-security-local` | `src/lib/auth/`, `src/lib/security/`, auth docs, RLS policy notes, `.env.example` placeholders | Product metrics or import parsers |
| `agent/bank-reconciliation` | `src/lib/bank/`, `src/lib/reconciliation/`, `tests/bank/`, `tests/reconciliation/`, `docs/bank-reconciliation.md` | Stripe/Patreon/Substack API client details unless matching requires a typed contract |
| `agent/connectors-imports` | `src/lib/connectors/`, import API route scaffolds, `tests/connectors/`, connector setup docs | Core metric formulas and dashboard layout |
| `agent/audience-content` | `src/lib/attribution/`, `src/lib/connectors/audience/`, `tests/audience/`, `tests/attribution/`, `docs/audience-and-attribution.md` | Bank reconciliation and auth/RLS policy changes |
| `agent/dashboard-ui` | `src/app/dashboard/`, `src/app/import/`, `src/components/`, chart components, UI docs | Schema migrations and connector credentials |
| `agent/qa-docs` | `docs/`, test strategy, PR checklist, acceptance notes | Runtime behavior changes unless fixing documented test failures |

## Ready Checklist

- Branch names are defined.
- File ownership is documented.
- CODEOWNERS placeholders exist.
- PR template includes security and revenue-recognition checks.
- Shared domain types are available in `src/lib/types.ts`.
- Mock samples exist in `samples/`.
