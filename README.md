# Portfolio

A modern personal portfolio site built with Next.js (App Router), Tailwind CSS, and Framer Motion. Optimized for Vercel deployment.

## Tech stack

- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Framer Motion**
- **TypeScript**
- **Supabase** (Work items with YouTube hover + click; optional Blog)
- **Work** — Hover to play video, click to open YouTube in new tab

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & deploy (Vercel)

1. Push the repo to GitHub (or connect your Git provider in Vercel).
2. In [Vercel](https://vercel.com), click **New Project** and import this repo.
3. Set **Environment Variables** (optional but recommended):
   - `NEXT_PUBLIC_SITE_URL` — Your production URL (e.g. `https://yoursite.com`) for sitemap and Open Graph.
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` — For Work (and optional Blog) from Supabase.
4. Deploy. Vercel will run `next build` and deploy.

No extra configuration needed; the project uses the default Next.js build.

## Project structure

```
app/
  layout.tsx       # Root layout, metadata, Navbar/Footer
  page.tsx         # Home (hero)
  globals.css
  about/           # About page
  work/            # Work grid (hover video, click → YouTube in new tab)
  contact/         # Contact form
  blog/            # Optional (not in nav); list + [slug]
components/        # Navbar, Footer, WorkCard, SkillBadge, SectionWrapper, ThemeProvider
lib/
  work.ts          # Work data (Supabase or fallback)
  blog.ts          # Blog data (Supabase or file fallback)
  youtube.ts       # YouTube URL/thumbnail/embed helpers
  supabase/
    server.ts      # Supabase client for server
supabase/migrations/
  002_work.sql     # Work table (title, youtube_url, client_meta, sort_order)
  001_posts.sql    # Optional: posts table for blog
```

## Work (vaibhavkadam.in-style)

**Hover** plays the YouTube video (muted); **click** opens the video in a new tab.

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Run `supabase/migrations/002_work.sql` in the SQL Editor to create the `work` table.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` (or Vercel).
4. In Table Editor → `work`, add rows: `title`, `youtube_url` (e.g. `https://www.youtube.com/watch?v=...`), `client_meta` (e.g. Starbucks), `sort_order`.

Without Supabase, the Work page shows fallback placeholder items.

## Blog (optional, not in nav)

**Option A – Supabase (recommended for production)**  
1. Create a project at [supabase.com](https://supabase.com).  
2. Run the SQL in `supabase/migrations/001_posts.sql` in the Supabase SQL Editor to create the `posts` table.  
3. Add env vars (see below).  
4. Insert rows into `posts` (slug, title, description, content, date).  

**Option B – Markdown (no backend)**  
If Supabase is not configured, the blog falls back to markdown files in `content/blog/`:

```yaml
---
title: "Post title"
description: "Short description"
date: "2024-01-15"
---
```

## Environment variables

Copy `.env.example` to `.env.local` and fill as needed:

- `NEXT_PUBLIC_SITE_URL` — Full site URL for sitemap and OG (optional).
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL (for Work and optional Blog).
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon/public key.

## License

MIT
