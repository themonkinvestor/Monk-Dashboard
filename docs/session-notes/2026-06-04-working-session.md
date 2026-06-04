# 2026-06-04 Working Session

## Session Goal

Today’s goal is to review the Monk dashboard MVP project plan, confirm repo
readiness, and decide whether the project can transition into parallel Codex
agent work. The MVP remains local-first while the repo foundation, documentation,
security posture, data boundaries, and agent file ownership are reviewed.

## Locked Decisions

- MVP is local-first.
- No Vercel deployment during MVP.
- Vercel is for future deployment readiness only.
- One repo only.
- One branch per Codex agent.
- Monk is repo owner.
- Teacher is collaborator/reviewer.
- No live data or secrets in GitHub.
- Currency is USD.
- Timezone is Pacific Time / America/Los_Angeles.
- Audience sources are Facebook, Instagram, YouTube, TikTok, Patreon, and Substack.

## Main Codex Project Plan Status

| Branch | PR link | Files created | Issues/errors | Review status | Ready for parallel agents |
| --- | --- | --- | --- | --- | --- |
| `agent/scaffold-foundation` | Pending | Foundation scaffold, docs, sample mock data, tests, Supabase migration, connector stubs, metrics/reconciliation rules | Files are present locally but not yet staged or committed; dependency checks were blocked because `npm` was unavailable in the runtime | Needs commit, local checks, and human review | Pending |

## Local Setup Status

- [ ] `npm install`
- [ ] `npm run dev`
- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm test`
- [ ] Missing scripts reviewed
- [ ] Errors/blockers documented

Current known blocker: dependency-based checks have not been run yet because the
available runtime did not expose `npm`, `npx`, `pnpm`, or `corepack`.

## Transition Gate

### Green

- [ ] `README.md` exists.
- [ ] `AGENTS.md` exists.
- [ ] `.env.example` exists.
- [ ] `.gitignore` protects secrets/live data.
- [ ] `docs/project-plan.md` exists.
- [ ] `docs/parallel-agents.md` exists.
- [ ] `docs/security-and-live-data.md` exists.
- [ ] `docs/local-setup.md` exists.
- [ ] Revenue rules are documented.
- [ ] Bank reconciliation rules are documented.
- [ ] Audience attribution rules are documented.
- [ ] File boundaries are documented.
- [ ] No live data or secrets are committed.

### Yellow

- Foundation mostly exists, but docs, file boundaries, `.gitignore`, or local
  setup need cleanup.

### Red

- No `AGENTS.md`.
- No project plan.
- No `.gitignore`.
- No file boundaries.
- Real data or secrets were committed.

## Agent Launch Plan

### Wave 1

- `agent/scaffold-foundation`
- `agent/schema-metrics`
- `agent/auth-security-local`

### Wave 2

- `agent/bank-reconciliation`
- `agent/connectors-imports`
- `agent/audience-content`

### Wave 3

- `agent/dashboard-ui`
- `agent/qa-docs`

## Decisions Made Today

- 

## Blockers

- 

## Next Actions

- [ ] Stage and commit the existing foundation scaffold.
- [ ] Run `npm install` in an environment with npm available.
- [ ] Run local checks: `npm run lint`, `npm run typecheck`, and `npm test`.
- [ ] Review `.gitignore` protections before any live import work.
- [ ] Confirm CODEOWNERS placeholders with real GitHub handles or teams.
- [ ] Open a PR for `agent/scaffold-foundation`.
- [ ] Review the transition gate with Monk and teacher.
- [ ] Launch Wave 1 agents only after the foundation PR is stable.
