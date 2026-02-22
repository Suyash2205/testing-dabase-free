"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { PostMeta } from "@/lib/blog";

export function BlogList({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) {
    return (
      <p className="text-zinc-500 dark:text-zinc-400">
        No posts yet.
      </p>
    );
  }

  return (
    <ul className="space-y-8">
      {posts.map((post, i) => (
        <motion.li
          key={post.slug}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="group block rounded-xl border border-zinc-200 bg-white p-6 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700"
          >
            <time className="text-sm text-zinc-500 dark:text-zinc-400">
              {post.date}
            </time>
            <h2 className="mt-2 text-xl font-semibold text-zinc-900 group-hover:text-zinc-700 dark:text-zinc-100 dark:group-hover:text-zinc-300">
              {post.title}
            </h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              {post.description}
            </p>
          </Link>
        </motion.li>
      ))}
    </ul>
  );
}
