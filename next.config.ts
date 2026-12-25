import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Friendly aliases for pages and sections that live on other routes
  async redirects() {
    return [
      { source: '/our-story', destination: '/about', permanent: true },
      { source: '/work', destination: '/portfolio', permanent: true },
      { source: '/social', destination: '/social-media', permanent: true },
    ]
  },
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
