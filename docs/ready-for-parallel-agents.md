# Ready For Parallel Agents Checklist

- [x] Foundation branch exists: `agent/scaffold-foundation`.
- [x] Required folder structure exists.
- [x] Shared domain types exist.
- [x] Docs describe revenue recognition, security, connectors, and local setup.
- [x] Branch ownership is documented.
- [x] CODEOWNERS placeholder exists.
- [x] PR template includes security and accounting checks.
- [x] Mock sample data exists.
- [x] Tests cover the most dangerous accounting rules.
- [x] `.gitignore` blocks local secrets and live exports.
- [x] Supabase migration scaffold exists with RLS enabled.

## Before Feature Branches Start

- Run `npm install`.
- Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.
- Replace CODEOWNERS placeholders with real GitHub handles or teams.
- Confirm no live files are present in the working tree.
