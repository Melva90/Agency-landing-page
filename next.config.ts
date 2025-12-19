import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "ncglobalmedia-admin-b8wd.vercel.app",
      },
    ],
  },
};

export default nextConfig;
