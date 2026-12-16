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
