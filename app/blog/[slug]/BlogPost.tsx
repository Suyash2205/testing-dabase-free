"use client";

import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";
import type { Post } from "@/lib/blog";

function MarkdownContent({ content }: { content: string }) {
  return (
    <article className="prose prose-zinc dark:prose-invert max-w-none prose-headings:font-semibold prose-a:text-zinc-600 prose-a:underline dark:prose-a:text-zinc-400">
      <ReactMarkdown>{content}</ReactMarkdown>
    </article>
  );
}

export function BlogPost({ post }: { post: Post }) {
  return (
    <div className="container-custom py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-3xl"
      >
        <Link
          href="/blog"
          className="mb-8 inline-block text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          ← Back to blog
        </Link>
        <time className="block text-sm text-zinc-500 dark:text-zinc-400">
          {post.date}
        </time>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {post.title}
        </h1>
        <div className="mt-10">
          <MarkdownContent content={post.content} />
        </div>
      </motion.div>
    </div>
  );
}
