"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import {
  getYouTubeThumbnailUrl,
  getYouTubeEmbedUrl,
  getYouTubeWatchUrl,
} from "@/lib/youtube";
import type { WorkItem } from "@/lib/work";

interface WorkCardProps {
  item: WorkItem;
  delay?: number;
}

export function WorkCard({ item, delay = 0 }: WorkCardProps) {
  const [hover, setHover] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const watchUrl = getYouTubeWatchUrl(item.youtube_url);
  const thumbnailUrl = getYouTubeThumbnailUrl(item.youtube_url);
  const embedUrl = getYouTubeEmbedUrl(item.youtube_url, true);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4 }}
      className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white transition dark:border-zinc-800 dark:bg-zinc-900/50"
    >
      <a
        href={watchUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block cursor-pointer"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
          {/* Poster / thumbnail */}
          {thumbnailUrl ? (
            <Image
              src={thumbnailUrl}
              alt={item.title}
              fill
              className="object-cover transition duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-zinc-500 dark:text-zinc-400">
              No preview
            </div>
          )}
          {/* Hover: YouTube embed (autoplay muted) */}
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{ opacity: hover ? 1 : 0 }}
            aria-hidden
          >
            <iframe
              ref={iframeRef}
              src={hover ? embedUrl : undefined}
              title={item.title}
              className="absolute inset-0 h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {item.title}
          </h3>
          {item.client_meta && (
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              {item.client_meta}
            </p>
          )}
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            Hover to play · Click to open in new tab
          </p>
        </div>
      </a>
    </motion.article>
  );
}
