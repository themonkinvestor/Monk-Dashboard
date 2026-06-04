# Agent Guide

This repository is prepared for parallel Codex agents. Keep work narrow, document
assumptions, and never commit live business data or secrets.

## Ground Rules

- Work on an `agent/*` branch, never directly on `main`.
- Keep changes inside the ownership area assigned in `docs/parallel-agents.md`.
- Use fake data from `samples/` or create obviously synthetic mock data.
- Do not commit `.env.local`, API tokens, OAuth tokens, customer emails, bank
  exports, live financial exports, or database snapshots.
- Preserve the revenue-recognition separation in
  `docs/revenue-recognition.md`.
- Add or update tests when touching metrics, imports, reconciliation, or
  connector normalization.

## Local Checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Architecture Defaults

- Next.js App Router under `src/app`.
- Shared domain types live in `src/lib/types.ts`.
- SDK clients must initialize lazily inside functions.
- CSV importers validate rows before normalization.
- Supabase RLS policies should assume private admin-only access for MVP.
