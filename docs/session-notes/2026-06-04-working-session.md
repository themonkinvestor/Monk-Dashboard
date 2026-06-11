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
| `main` | Not needed for initial foundation import | Foundation scaffold, docs, sample mock data, tests, Supabase migration, connector stubs, metrics/reconciliation rules | Foundation commit is pushed; `main` is default; npm is installed; local validation checks still need to run | Needs local checks and human review | Pending |
| `agent/scaffold-foundation` | Not needed for initial foundation import | Same foundation commit as `main` | Historical foundation branch still exists on GitHub | Reference branch only | No |

## Local Setup Status

- [x] `npm install`
- [ ] `npm run dev`
- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm test`
- [ ] Missing scripts reviewed
- [ ] Errors/blockers documented

Current status: Node.js and npm are installed. `npm install` generated
`package-lock.json`. Local validation commands still need to run.

## Transition Gate

### Green

- [x] `README.md` exists.
- [x] `AGENTS.md` exists.
- [x] `.env.example` exists.
- [x] `.gitignore` protects secrets/live data.
- [x] `docs/project-plan.md` exists.
- [x] `docs/parallel-agents.md` exists.
- [x] `docs/security-and-live-data.md` exists.
- [x] `docs/local-setup.md` exists.
- [x] Revenue rules are documented.
- [x] Bank reconciliation rules are documented.
- [x] Audience attribution rules are documented.
- [x] File boundaries are documented.
- [x] No live data or secrets are committed.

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

- Foundation scaffold was committed and pushed to GitHub.
- Lowercase `main` was created and set as the default branch.
- Initial foundation PR is no longer needed because `main` already contains the
  foundation commit.
- Future work should use one branch per agent and PRs into `main`.
- Node.js and npm were installed locally.

## Blockers

- Local validation checks have not run yet.
- Confirm and delete the extra capitalized `Main` branch if it still appears on
  GitHub.

## Next Actions

- [x] Stage and commit the existing foundation scaffold.
- [x] Run `npm install` in an environment with npm available.
- [ ] Run local checks: `npm run lint`, `npm run typecheck`, and `npm test`.
- [ ] Review `.gitignore` protections before any live import work.
- [ ] Confirm CODEOWNERS placeholders with real GitHub handles or teams.
- [ ] Delete extra `Main` branch if it still exists.
- [ ] Review the transition gate with Monk and teacher.
- [ ] Launch Wave 1 agents only after local checks pass.
