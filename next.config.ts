import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Self-contained server in .next/standalone, used by the Dockerfile (Coolify).
  output: "standalone",
  // Dev only: lets the dev server serve its assets and HMR to a Cloudflare
  // quick tunnel (cloudflared tunnel --url http://localhost:3000).
  allowedDevOrigins: ["*.trycloudflare.com"],
  // Security and cache headers. vercel.json holds the same set, but only Vercel
  // reads it; self-hosted deploys (Coolify) get them from here.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      // Review pages and sketches: crawlable but never indexed (see src/app/robots.ts).
      ...["/design-system/:path*", "/sketches/:path*"].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  images: {
    // AVIF first (smaller), WebP fallback. 60 is used for soft-faded hero scenes.
    formats: ["image/avif", "image/webp"],
    qualities: [60, 70, 75, 80],
  },
  async redirects() {
    return [
      // Pages of the old WordPress site on lith-on.com, so their search rankings
      // carry over. Its theme demo pages (/team/…, /portfolio/…, /product/…) are
      // left to 404 on purpose.
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/our-team", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/join-us", destination: "/careers", permanent: true },
      { source: "/gallery", destination: "/case-studies", permanent: true },
      { source: "/portfolio", destination: "/case-studies", permanent: true },
      { source: "/service", destination: "/services", permanent: true },
      { source: "/service/services-lith-on", destination: "/services", permanent: true },
      { source: "/category/blog", destination: "/blog", permanent: true },
      { source: "/lith-on", destination: "/", permanent: true },
      {
        source: "/applications",
        destination: "/industries",
        permanent: true,
      },
      // /blog was redirected to /resources until real articles existed (audit
      // decision 11.6). Restored on 26 Nov 2026 with three articles (src/data/blog.ts).
      // The /hero-2 prototype became the homepage hero (20 Nov 2026).
      {
        source: "/hero-2",
        destination: "/",
        permanent: false,
      },
      // Product renames (owner, 4 Dec 2026): Magna-C&I 260 kWh became C&I 261 kWh,
      // LT215 became Lith-On 1 MWh. Old links keep working.
      {
        source: "/products/magna-ci",
        destination: "/products/ci-261",
        permanent: true,
      },
      {
        source: "/products/lt215",
        destination: "/products/lithon-1mwh",
        permanent: true,
      },
      // /leadership showed only demo names and was removed (owner, 23 Dec 2026).
      // Temporary, so the page can return once real profiles arrive.
      {
        source: "/leadership",
        destination: "/about",
        permanent: false,
      },
      {
        source: "/applications/:path*",
        destination: "/industries/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
