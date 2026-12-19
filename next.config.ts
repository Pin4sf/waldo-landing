import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options",        value: "SAMEORIGIN" },
          { key: "X-XSS-Protection",       value: "1; mode=block" },
          { key: "Referrer-Policy",         value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },

  // Apple and Google fetch the passkey files from the apex and do not follow redirects.
  async redirects() {
    return [
      {
        source: "/:path((?!\\.well-known/).*)",
        has: [{ type: "host", value: "heywaldo.in" }],
        destination: "https://www.heywaldo.in/:path",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
