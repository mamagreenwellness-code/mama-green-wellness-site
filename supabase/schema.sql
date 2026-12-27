-- Mama Green Wellness back office (Supabase). Run once in the SQL editor or via the connector.
create table if not exists public.submissions (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  kind text not null,            -- Wellness Check, Waitlist, Consultation request, Ask Mama follow-up, Partner inquiry, Grow application, Grow interest
  name text,
  email text,
  data jsonb not null default '{}'::jsonb,  -- every answer as submitted (profile, scores, consent, phone, instagram...)
  page text,
  user_agent text
);
create table if not exists public.ask_logs (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  question text not null,
  answer text,
  followup boolean not null default false,
  page text
);
-- Only the server (service role) writes or reads. No public access.
alter table public.submissions enable row level security;
alter table public.ask_logs enable row level security;
create index if not exists submissions_kind_created on public.submissions (kind, created_at desc);
create or replace view public.wellness_leads with (security_invoker = true) as
  select created_at, name, email, data->>'phone' as phone, data->>'instagram' as instagram, data->>'business' as business,
         data#>>'{profile,industry}' as industry, data#>>'{profile,stage}' as stage, data#>>'{profile,household}' as household,
         data->>'role' as role, (data->>'average')::numeric as average, data->'scores' as scores, data#>'{profile,interest}' as interests,
         (data->>'consent')::boolean as consent
  from public.submissions where kind = 'Wellness Check';
-- The website server writes with the project's publishable key: insert only, never read.
drop policy if exists "website can add submissions" on public.submissions;
create policy "website can add submissions" on public.submissions for insert to anon with check (char_length(kind) < 60);
drop policy if exists "website can add ask logs" on public.ask_logs;
create policy "website can add ask logs" on public.ask_logs for insert to anon with check (char_length(question) <= 2000);
revoke select, update, delete on public.submissions, public.ask_logs from anon, authenticated;
revoke all on public.wellness_leads from anon, authenticated;
-- 2026-12-19: live campaign tracker. Contributions get written by a future payment webhook (service role).
create table if not exists public.contributions (
  id bigint generated always as identity primary key, created_at timestamptz not null default now(),
  amount_cents integer not null check (amount_cents > 0), currency text not null default 'usd',
  status text not null default 'pending', provider text, provider_ref text unique);
alter table public.contributions enable row level security;
revoke all on public.contributions from anon, authenticated;
-- Aggregates only (no personal data), callable by the website: /api/stats
create or replace function public.campaign_stats() returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'wellness_checks', (select count(*) from public.submissions where kind = 'Wellness Check' and coalesce(email,'') not ilike '%@example.com'),
    'checks_today', (select count(*) from public.submissions where kind = 'Wellness Check' and coalesce(email,'') not ilike '%@example.com' and created_at >= date_trunc('day', now() at time zone 'America/New_York') at time zone 'America/New_York'),
    'raised_cents', (select coalesce(sum(amount_cents),0) from public.contributions where status = 'paid'),
    'backers', (select count(*) from public.contributions where status = 'paid'),
    'as_of', now());
$$;
revoke all on function public.campaign_stats() from public;
grant execute on function public.campaign_stats() to anon;
-- 2026-12-19: segmentation views (back office only; revoked from anon). crm_contacts = one row per submission,
-- crm_customers = one row per email (latest Wellness Check wins) with first/last seen and touchpoints.
-- See migration crm_segment_views in Supabase for the full definitions.
-- 2026-12-26: Care Package orders, written only by api/stripe-webhook.mjs with the service role key.
-- No policies on purpose: the publishable key is public, so it must never be able to add or read orders.
create table if not exists public.orders (
  id bigint generated always as identity primary key, created_at timestamptz not null default now(),
  stripe_session_id text not null unique, stripe_payment_intent text unique, livemode boolean not null,
  payment_status text not null check (payment_status in ('processing','paid','failed')),
  fulfillment_status text not null default 'new' check (fulfillment_status in ('new','packed','shipped','delivered','canceled')),
  package text not null, quantity integer not null default 1,
  subtotal_cents integer not null, tax_cents integer not null default 0, total_cents integer not null, refunded_cents integer not null default 0, currency text not null default 'usd',
  name text, email text, phone text, shipping_address jsonb, gift_note text,
  ref text); -- Share & Earn code of the member who referred the sale
alter table public.orders enable row level security;
revoke all on public.orders from anon, authenticated;
