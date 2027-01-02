import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Runtime optimization ON (default): Next serves resized WebP/AVIF
    // variants, so the 382KB hero PNG is never shipped raw to phones.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async headers() {
    // Static security headers stay cacheable. The nonce-based Content-Security-Policy
    // for HTML documents is generated per request in src/proxy.ts.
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
      {
        source: "/api/(.*)",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};

export default nextConfig;
