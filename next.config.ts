import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.0.183'],
  async redirects() {
    return [{ source: '/work', destination: '/experience', permanent: true }];
  },
};

export default nextConfig;
