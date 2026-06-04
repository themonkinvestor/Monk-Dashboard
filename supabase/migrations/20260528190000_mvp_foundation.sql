create extension if not exists pgcrypto;

create type public.revenue_source as enum ('stripe', 'patreon', 'substack', 'bank', 'manual');
create type public.recognition_basis as enum ('actual', 'expected', 'reconciliation_only');
create type public.reconciliation_status as enum ('candidate', 'matched', 'review_required', 'rejected');
create type public.sync_status as enum ('queued', 'running', 'succeeded', 'failed', 'partial');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'viewer' check (role in ('admin', 'viewer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.data_sources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  source public.revenue_source,
  connector text not null,
  status text not null default 'planned',
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  source public.revenue_source not null,
  source_id text,
  name text not null,
  category text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.customer_refs (
  id uuid primary key default gen_random_uuid(),
  source public.revenue_source not null,
  source_id text not null,
  customer_hash text not null,
  created_at timestamptz not null default now(),
  unique (source, source_id)
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  source public.revenue_source not null,
  source_id text not null,
  customer_ref_id uuid references public.customer_refs(id),
  product_id uuid references public.products(id),
  status text not null,
  tier_name text,
  amount_cents integer not null default 0,
  currency text not null default 'USD',
  interval text not null default 'month',
  started_at timestamptz,
  canceled_at timestamptz,
  current_period_ends_at timestamptz,
  created_at timestamptz not null default now(),
  unique (source, source_id)
);

create table public.revenue_events (
  id uuid primary key default gen_random_uuid(),
  source public.revenue_source not null,
  source_id text not null,
  event_type text not null,
  recognition_basis public.recognition_basis not null,
  occurred_at timestamptz not null,
  currency text not null default 'USD',
  amount_cents integer not null,
  fee_cents integer not null default 0,
  product_id uuid references public.products(id),
  customer_ref_id uuid references public.customer_refs(id),
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now(),
  unique (source, source_id, event_type)
);

create table public.bank_transactions (
  id uuid primary key default gen_random_uuid(),
  source_id text not null,
  posted_at date not null,
  description text not null,
  amount_cents integer not null,
  currency text not null default 'USD',
  transaction_type text not null default 'unknown',
  category text,
  source_tag text,
  dedupe_key text not null unique,
  needs_review boolean not null default true,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table public.reconciliation_matches (
  id uuid primary key default gen_random_uuid(),
  bank_transaction_id uuid not null references public.bank_transactions(id) on delete cascade,
  revenue_event_ids uuid[] not null default '{}',
  status public.reconciliation_status not null default 'candidate',
  amount_cents integer not null,
  confidence numeric(4, 3) not null default 0,
  reason text not null,
  matched_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.import_batches (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  filename text not null,
  row_count integer not null default 0,
  imported_count integer not null default 0,
  rejected_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.connector_sync_runs (
  id uuid primary key default gen_random_uuid(),
  connector text not null,
  status public.sync_status not null default 'queued',
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  records_seen integer not null default 0,
  records_imported integer not null default 0,
  error_message text
);

create table public.audience_snapshots (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  captured_at timestamptz not null,
  audience_count integer not null default 0,
  reach integer,
  impressions integer,
  watch_time_seconds integer,
  engagement_count integer,
  profile_visits integer,
  link_clicks integer,
  created_at timestamptz not null default now()
);

create table public.content_metrics (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  content_id text not null,
  title text not null,
  published_at timestamptz,
  captured_at timestamptz not null,
  reach integer,
  impressions integer,
  watch_time_seconds integer,
  engagement_count integer,
  link_clicks integer,
  conversion_count integer,
  attributed_revenue_cents integer,
  created_at timestamptz not null default now()
);

create table public.campaigns (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  source text,
  medium text,
  campaign_code text,
  landing_page text,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.attribution_touchpoints (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references public.campaigns(id),
  source text not null,
  medium text,
  content_id text,
  landing_page text,
  referral_code text,
  stripe_metadata_key text,
  customer_ref_id uuid references public.customer_refs(id),
  occurred_at timestamptz not null,
  converted_revenue_event_id uuid references public.revenue_events(id),
  created_at timestamptz not null default now()
);

create table public.funnel_events (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references public.campaigns(id),
  customer_ref_id uuid references public.customer_refs(id),
  event_name text not null,
  occurred_at timestamptz not null,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  bank_transaction_id uuid references public.bank_transactions(id),
  amount_cents integer not null,
  category text not null,
  incurred_at date not null,
  note text,
  created_at timestamptz not null default now()
);

create table public.manual_adjustments (
  id uuid primary key default gen_random_uuid(),
  adjustment_type text not null,
  amount_cents integer not null,
  reason text not null,
  applied_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table public.insight_flags (
  id uuid primary key default gen_random_uuid(),
  severity text not null check (severity in ('info', 'warning', 'critical')),
  category text not null,
  title text not null,
  detail text not null,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.data_sources enable row level security;
alter table public.products enable row level security;
alter table public.customer_refs enable row level security;
alter table public.subscriptions enable row level security;
alter table public.revenue_events enable row level security;
alter table public.bank_transactions enable row level security;
alter table public.reconciliation_matches enable row level security;
alter table public.import_batches enable row level security;
alter table public.connector_sync_runs enable row level security;
alter table public.audience_snapshots enable row level security;
alter table public.content_metrics enable row level security;
alter table public.campaigns enable row level security;
alter table public.attribution_touchpoints enable row level security;
alter table public.funnel_events enable row level security;
alter table public.expenses enable row level security;
alter table public.manual_adjustments enable row level security;
alter table public.insight_flags enable row level security;

create or replace function public.current_user_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  );
$$;

create policy "Users can read their own profile"
on public.profiles
for select
to authenticated
using (id = auth.uid() or public.current_user_is_admin());

create policy "Admins can manage profiles"
on public.profiles
for all
to authenticated
using (public.current_user_is_admin())
with check (public.current_user_is_admin());

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'data_sources',
    'products',
    'customer_refs',
    'subscriptions',
    'revenue_events',
    'bank_transactions',
    'reconciliation_matches',
    'import_batches',
    'connector_sync_runs',
    'audience_snapshots',
    'content_metrics',
    'campaigns',
    'attribution_touchpoints',
    'funnel_events',
    'expenses',
    'manual_adjustments',
    'insight_flags'
  ]
  loop
    execute format(
      'create policy %I on public.%I for all to authenticated using (public.current_user_is_admin()) with check (public.current_user_is_admin())',
      'Admins can manage ' || table_name,
      table_name
    );
  end loop;
end $$;
