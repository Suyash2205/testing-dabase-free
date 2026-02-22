import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { getSupabase, isSupabaseConfigured } from "./supabase/server";

const postsDir = path.join(process.cwd(), "content/blog");

export interface PostMeta {
  title: string;
  description: string;
  date: string;
  slug: string;
}

export interface Post extends PostMeta {
  content: string;
}

// —— File-based (fallback when Supabase is not configured) ——

function getPostSlugsFromFiles(): string[] {
  if (!fs.existsSync(postsDir)) return [];
  return fs.readdirSync(postsDir).filter((f) => f.endsWith(".md"));
}

function getPostBySlugFromFiles(slug: string): Post | null {
  const fullPath = path.join(postsDir, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    date: data.date ?? "",
    content,
  };
}

// —— Supabase ——

export async function getPostSlugs(): Promise<string[]> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabase()!;
    const { data, error } = await supabase
      .from("posts")
      .select("slug")
      .order("date", { ascending: false });
    if (!error && data) return data.map((r) => r.slug);
  }
  return getPostSlugsFromFiles().map((s) => s.replace(/\.md$/, ""));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabase()!;
    const { data, error } = await supabase
      .from("posts")
      .select("slug, title, description, content, date")
      .eq("slug", slug)
      .single();
    if (!error && data) {
      return {
        slug: data.slug,
        title: data.title ?? slug,
        description: data.description ?? "",
        content: data.content ?? "",
        date: data.date ?? "",
      };
    }
    return null;
  }
  return getPostBySlugFromFiles(slug);
}

export async function getAllPosts(): Promise<PostMeta[]> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabase()!;
    const { data, error } = await supabase
      .from("posts")
      .select("slug, title, description, date")
      .order("date", { ascending: false });
    if (!error && data) {
      return data.map((row) => ({
        slug: row.slug,
        title: row.title ?? "",
        description: row.description ?? "",
        date: row.date ?? "",
      }));
    }
    return [];
  }
  const slugs = getPostSlugsFromFiles();
  const posts = slugs
    .map((s) => getPostBySlugFromFiles(s.replace(/\.md$/, "")))
    .filter((p): p is Post => p !== null)
    .map(({ content: _, ...meta }) => meta)
    .sort((a, b) => (b.date > a.date ? 1 : -1));
  return posts;
}
