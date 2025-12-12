import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["localhost", "admin.yourdomain.com"], 
  },
};

export default nextConfig;
