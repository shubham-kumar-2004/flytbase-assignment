import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Uncomment and set this if your repo is not at root (e.g., username.github.io/repo-name)
  // basePath: '/autonomous-operator',
  // assetPrefix: '/autonomous-operator/',
};

export default nextConfig;
