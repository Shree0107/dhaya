type LoaderArgs = { src: string; width: number; quality?: number };

/**
 * next/image loader.
 * - Unsplash URLs are resized by Unsplash's own CDN (auto=format gives AVIF/WebP).
 * - Local files in /public are returned unchanged.
 */
export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith("https://images.unsplash.com")) {
    const url = new URL(src);
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 60));
    return url.toString();
  }
  return src;
}
