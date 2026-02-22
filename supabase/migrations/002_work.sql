-- Work items: hover video (YouTube) + click opens in new tab
-- Run in Supabase SQL Editor after 001_posts.sql (if you use blog) or standalone.

create table if not exists public.work (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  youtube_url text not null,
  client_meta text default '',
  sort_order int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.work enable row level security;

create policy "Allow public read access on work"
  on public.work
  for select
  using (true);

create index if not exists work_sort_order_idx on public.work (sort_order asc);

-- Example (replace with real YouTube URLs):
-- insert into public.work (title, youtube_url, client_meta, sort_order)
-- values
--   ('Starbucks Rave', 'https://www.youtube.com/watch?v=VIDEO_ID', 'Starbucks', 0),
--   ('Fila', 'https://www.youtube.com/watch?v=VIDEO_ID', 'FILA', 1);
