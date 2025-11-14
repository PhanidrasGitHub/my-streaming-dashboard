import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // allow external image domains and disable the built-in optimizer in development
    // (Turbopack/dev server may return 404 for the /_next/image proxy for some external URLs)
    domains: ["image.tmdb.org", "images.unsplash.com"],
    unoptimized: true,
  },
};

export default nextConfig;
