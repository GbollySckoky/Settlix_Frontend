import process from "node:process";

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Avoid reloading stale Turbopack state when restarting the dev server.
    turbopackFileSystemCacheForDev: false,
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || process.env.BASE_URL,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
};

export default nextConfig;
