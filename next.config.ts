import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Pin the workspace root so a lockfile in a parent directory is never picked up.
  turbopack: {
    root: __dirname,
  },
  experimental: {
    // A restored .next/cache can serve stale compiled CSS on a fresh build; build cold.
    turbopackFileSystemCacheForBuild: false,
    optimizePackageImports: ["framer-motion"],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
    // Don't optimize external favicon URLs
    unoptimized: process.env.NODE_ENV === 'development',
  },
  // Suppress favicon fetch errors in development
  onDemandEntries: {
    maxInactiveAge: 60 * 1000, // Increased to 60 seconds to prevent page disposal when switching tabs
    pagesBufferLength: 5, // Increased buffer to keep more pages in memory
  },
};

export default nextConfig;
