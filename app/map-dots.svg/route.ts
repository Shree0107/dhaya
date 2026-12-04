import { getWorldMap } from "@/lib/world-map-data";

// Generated once at build time and served as a static, long-cached file.
export const dynamic = "force-static";

export function GET() {
  return new Response(getWorldMap().svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
