import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  typescript: {
    // ignoreBuildErrors: true,
  },
  experimental: {
    optimizePackageImports: ['recharts', 'framer-motion'],
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: false,
  env: {
    CUSTOM_KEY: 'value',
  },
};

export default nextConfig;
