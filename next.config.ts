import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.CMS_DEMO_MODE ? ".next-demo" : ".next",
  experimental: {
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
};

export default nextConfig;
