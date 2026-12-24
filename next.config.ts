import type { NextConfig } from "next";

const securityHeaders = [
  // Only this site may show its pages in a frame (the CMS preview does).
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Old staging address: send it to the real domain (301). Exact host only, so Vercel preview links keep working.
      {
        source: "/:path*",
        has: [{ type: "host", value: "one-community-one\\.vercel\\.app" }],
        destination: "https://www.onecommunityhomehealth.com/:path*",
        statusCode: 301,
      },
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
