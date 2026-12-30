import type { NextConfig } from "next";
import path from "path";

// Sent with every response. frame-ancestors stays 'self' because the case study shows AeroNexa's 3D viewer in a frame.
const securityHeaders = [
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  // Friendly aliases for pages and sections that live on other routes
  async redirects() {
    return [
      { source: '/our-story', destination: '/about', permanent: true },
      { source: '/work', destination: '/portfolio', permanent: true },
      // Skybound Airlines was withdrawn; send old links to Sky Empire
      { source: '/work/skybound-airlines', destination: '/work/sky-empire', permanent: false },
      { source: '/social', destination: '/social-media', permanent: true },
    ]
  },
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
