import { getAllPosts } from "@/lib/blog";
import { BlogList } from "./BlogList";

export const metadata = {
  title: "Blog",
  description: "Articles and notes on development and design.",
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="container-custom py-20">
      <div className="mb-16">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-5xl">
          Blog
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Articles and notes on development, design, and side projects.
        </p>
      </div>
      <BlogList posts={posts} />
    </div>
  );
}
