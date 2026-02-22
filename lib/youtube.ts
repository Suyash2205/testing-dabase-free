/**
 * YouTube URL helpers: extract video ID, thumbnail, embed URL
 */

const YOUTUBE_ID_REGEX =
  /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;

export function getYouTubeVideoId(url: string): string | null {
  if (!url || typeof url !== "string") return null;
  const m = url.trim().match(YOUTUBE_ID_REGEX);
  return m ? m[1] : null;
}

export function getYouTubeThumbnailUrl(
  url: string,
  quality: "default" | "mq" | "hq" | "sd" | "maxres" = "maxres"
): string {
  const id = getYouTubeVideoId(url);
  if (!id) return "";
  const suffix =
    quality === "maxres"
      ? "maxresdefault"
      : quality === "sd"
        ? "sddefault"
        : quality === "hq"
          ? "hqdefault"
          : quality === "mq"
            ? "mqdefault"
            : "default";
  return `https://img.youtube.com/vi/${id}/${suffix}.jpg`;
}

export function getYouTubeEmbedUrl(url: string, autoplay = true): string {
  const id = getYouTubeVideoId(url);
  if (!id) return "";
  const params = new URLSearchParams({
    autoplay: autoplay ? "1" : "0",
    mute: "1",
    rel: "0",
  });
  return `https://www.youtube.com/embed/${id}?${params.toString()}`;
}

export function getYouTubeWatchUrl(url: string): string {
  const id = getYouTubeVideoId(url);
  if (!id) return url;
  return `https://www.youtube.com/watch?v=${id}`;
}
