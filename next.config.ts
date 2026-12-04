import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Images are served through components/ui/img.tsx, which applies lib/image-loader.ts so
    // Unsplash's own CDN delivers AVIF/WebP at the requested width.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  poweredByHeader: false,
  experimental: {
    // Inlines the (small) stylesheet into the HTML, removing a render-blocking request on first load.
    inlineCss: false,
  },
};

export default nextConfig;
