# How to test the portfolio

## 1. Install and run locally

```bash
cd /Users/suyash/Vaibhav_test
npm install
npm run dev
```

Open **http://localhost:3000** and click through:

- **Home** – Hero, CTAs, social links
- **About** – Bio, skills, timeline
- **Projects** – Project cards, hover, links
- **Blog** – List (from markdown until Supabase is set up)
- **Contact** – Form, submit (no backend yet)

Theme toggle (dark/light) and mobile menu should work.

---

## 2. Test the build (no Supabase)

Without any `.env.local`, the app uses **markdown** for the blog.

```bash
npm run build
npm run start
```

Visit http://localhost:3000/blog – you should see posts from `content/blog/*.md`.  
Visit http://localhost:3000/blog/first-post (or second-post) – post page loads.  
Visit http://localhost:3000/blog/non-existent – 404.

---

## 3. Test with Supabase (blog from database)

### 3.1 Create Supabase project

1. Go to [supabase.com](https://supabase.com) → New project.
2. Note **Project URL** and **anon public** key (Settings → API).

### 3.2 Create the posts table

1. In Supabase: **SQL Editor** → New query.
2. Paste the contents of `supabase/migrations/001_posts.sql`.
3. Run the query.

### 3.3 Add env vars locally

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3.4 Insert a test post

In Supabase: **Table Editor** → `posts` → Insert row, or run in SQL Editor:

```sql
insert into public.posts (slug, title, description, content, date)
values (
  'my-first-post',
  'My first post',
  'A test post from Supabase.',
  '## Hello\n\nThis post comes from Supabase.',
  '2024-02-22'
);
```

### 3.5 Run the app and test blog

```bash
npm run dev
```

- **http://localhost:3000/blog** – List should include “My first post” (from Supabase).
- **http://localhost:3000/blog/my-first-post** – Post page loads with title and content.
- **http://localhost:3000/blog/not-a-slug** – 404.

Restart dev after changing `.env.local`.

---

## 4. Test loading and error states

### Loading

- Throttle network in DevTools (Network → Slow 3G) and go to `/blog` or `/blog/[slug]` – you should see the skeleton loaders.

### Error

- In `.env.local`, set a wrong `NEXT_PUBLIC_SUPABASE_URL` (e.g. `https://invalid.supabase.co`) and restart.
- Open `/blog` – you may see “No posts yet” (graceful fallback) or, if the client throws, the error boundary with “Try again” / “Back to blog”.

---

## 5. Test SEO and sitemap

With the app running:

- **Sitemap:** http://localhost:3000/sitemap.xml – Should list `/`, `/about`, `/projects`, `/blog`, `/contact`, and each blog post URL.
- **Robots:** http://localhost:3000/robots.txt – Should allow `/` and point to the sitemap.
- **Blog post meta:** View source on a post page (e.g. `/blog/my-first-post`) – `<title>` and `<meta name="description">` (and OG tags if you use a tool) should match the post.

---

## 6. Test on Vercel (optional)

1. Push the repo to GitHub and import the project in Vercel.
2. In Vercel: **Settings → Environment Variables** – Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (and optionally `NEXT_PUBLIC_SITE_URL`).
3. Deploy. After deploy, open `https://your-app.vercel.app/blog` and `/blog/my-first-post` to confirm they work.

---

## Quick checklist

| What to test              | How                                      |
|---------------------------|------------------------------------------|
| All pages load            | Click Home, About, Projects, Blog, Contact |
| Blog list (markdown)      | Run without Supabase env → see file-based posts |
| Blog list (Supabase)      | Set Supabase env, add post → see DB post |
| Blog post by slug          | Open `/blog/<slug>`                      |
| 404 for missing post      | Open `/blog/fake-slug`                   |
| Loading skeletons         | Slow 3G + navigate to blog / post        |
| Error boundary            | Wrong Supabase URL → trigger error UI   |
| Theme toggle              | Click sun/moon in navbar                 |
| Mobile menu               | Resize to mobile, open hamburger         |
| Sitemap / robots          | Open `/sitemap.xml`, `/robots.txt`       |
| Production build          | `npm run build && npm run start`         |
