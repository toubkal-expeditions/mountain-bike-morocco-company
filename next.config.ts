import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Source photography is already compressed as WebP.
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
