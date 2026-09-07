import type { NextConfig } from "next";

/**
 * Y999 Games - Next.js Configuration
 * Domain: y9999games.com.pk
 *
 * Note: optimizeCss / inlineCss / Critters are intentionally OFF.
 * They can exhaust RAM and freeze macOS during `next dev`.
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,

  // Keep Turbopack lean; ignore scrape/cache dirs from watching
  turbopack: {
    // Prevent accidental tracing outside the project
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 320, 384],
    qualities: [75, 80, 90, 100],
  },

  async redirects() {
    return [
      { source: "/download-3-patti-world", destination: "/download-y999", permanent: true },
      { source: "/deposit-money-in-3-patti-world", destination: "/deposit-money-in-y999", permanent: true },
      { source: "/withdraw-money-from-3-patti-world", destination: "/withdraw-money-from-y999", permanent: true },
      { source: "/3-patti-world-for-pc", destination: "/y999-for-pc", permanent: true },
      { source: "/download-card-rummy", destination: "/download-y999", permanent: true },
      { source: "/deposit-money-in-card-rummy", destination: "/deposit-money-in-y999", permanent: true },
      { source: "/withdraw-money-from-card-rummy", destination: "/withdraw-money-from-y999", permanent: true },
      { source: "/card-rummy-for-pc", destination: "/y999-for-pc", permanent: true },
      { source: "/blog/is-3-patti-world-safe-legal-pakistan", destination: "/blog/is-y999-safe-real-or-fake-pakistan", permanent: true },
      { source: "/blog/is-3-patti-world-real-or-fake", destination: "/blog/is-y999-safe-real-or-fake-pakistan", permanent: true },
      { source: "/blog/create-3-patti-world-account-and-login", destination: "/blog/y999-account-create-and-login", permanent: true },
      { source: "/blog/create-account-login", destination: "/blog/y999-account-create-and-login", permanent: true },
      { source: "/blog/3-patti-world-bonuses-vip-guide", destination: "/blog/y999-referral-code-and-bonuses", permanent: true },
      { source: "/blog/tips-to-win-big-in-3-patti-world", destination: "/blog/y999-tips-common-mistakes-to-avoid", permanent: true },
      { source: "/blog/3-patti-world-tips-10-smart-tricks", destination: "/blog/y999-tips-common-mistakes-to-avoid", permanent: true },
      { source: "/api/robots", destination: "/robots.txt", permanent: true },
      { source: "/api/sitemap", destination: "/sitemap-index.xml", permanent: true },
      { source: "/sitemap.xml", destination: "/sitemap-index.xml", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        source: "/css/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/favicon.ico",
        headers: [
          { key: "X-Robots-Tag", value: "noindex" },
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  // Only applied when using --webpack; keep watch ignores for safety
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ...(config.watchOptions || {}),
        ignored: [
          "**/node_modules/**",
          "**/.git/**",
          "**/.next/**",
          "**/.firecrawl/**",
          "**/agent-transcripts/**",
        ],
      };
    }
    return config;
  },

  experimental: {
    // Do NOT enable optimizeCss / inlineCss here — Critters freezes low-RAM Macs in dev.
    scrollRestoration: true,
  },
};

export default nextConfig;
