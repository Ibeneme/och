import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  experimental: {
    // 404 for unmatched URLs (/nope, /es/nope); needed because the root layout is [locale].
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/es/home", destination: "/es", permanent: true },
      { source: "/privacypolicy", destination: "/privacy-policy", statusCode: 301 },
      { source: "/terms-and-services", destination: "/terms-of-service", statusCode: 301 },
      { source: "/es/privacypolicy", destination: "/es/privacy-policy", statusCode: 301 },
      { source: "/es/terms-and-services", destination: "/es/terms-of-service", statusCode: 301 },
    ];
  },
};

export default nextConfig;
