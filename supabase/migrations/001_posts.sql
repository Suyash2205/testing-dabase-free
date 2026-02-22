-- Blog posts table for portfolio
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor) or via Supabase CLI.

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text default '',
  content text not null,
  date text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Allow public read access (anon key can read)
alter table public.posts enable row level security;

create policy "Allow public read access on posts"
  on public.posts
  for select
  using (true);

-- Optional: index for listing by date
create index if not exists posts_date_idx on public.posts (date desc);

-- Optional: trigger to keep updated_at in sync (run as postgres/superuser if you have triggers)
-- create or replace function public.set_updated_at()
-- returns trigger as $$
-- begin
--   new.updated_at = now();
--   return new;
-- end;
-- $$ language plpgsql;
-- create trigger posts_updated_at
--   before update on public.posts
--   for each row execute function public.set_updated_at();
