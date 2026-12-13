import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/wedding", destination: "/wedding/index.html" }];
  },
};

export default nextConfig;
