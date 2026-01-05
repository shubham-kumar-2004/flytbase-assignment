import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/flytbase-assignment',
  assetPrefix: '/flytbase-assignment/',
};

export default nextConfig;
