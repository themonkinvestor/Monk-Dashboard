# Local Setup

## Prerequisites

- Node.js 20.9 or newer.
- npm.
- Supabase CLI for local Postgres/Auth development.

## Install

```bash
npm install
cp .env.example .env.local
```

Edit `.env.local` with local Supabase values and test-mode provider credentials
only. Never commit `.env.local`.

## Supabase Local

```bash
supabase start
supabase db reset
```

Use the local Supabase Studio URL printed by the CLI to inspect tables. The MVP
migration enables RLS and adds admin-only policy scaffolding.

## App

```bash
npm run dev
```

Open `http://localhost:3000/dashboard`.

## Checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

If dependencies are not installed, run `npm install` first.
