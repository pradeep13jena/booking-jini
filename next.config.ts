import type { NextConfig } from "next";

import { wordpressRedirects } from "./src/lib/redirects/wordpress";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Old WordPress URLs (posts, categories, product pages) → their new pages, so search rankings
  // and inbound links carry over. Map: src/lib/redirects/wordpress.ts
  async redirects() {
    return wordpressRedirects();
  },
  images: {
    // TEMP: placeholder hosts for the About page — remove once real assets land
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      { protocol: "https", hostname: "i.pravatar.cc" },
      // Sanity image CDN (blog cover images)
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
};

export default nextConfig;
