import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  async redirects() {
    return [
      // Sanity Studio is gone — the self-owned CMS lives at /admin.
      { source: "/studio", destination: "/admin/", permanent: false },
      { source: "/studio/:path*", destination: "/admin/", permanent: false },
    ];
  },
};

export default nextConfig;
