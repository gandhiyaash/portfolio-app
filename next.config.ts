import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.0.183'],
  // 90 keeps small interface text in the product screenshots crisp.
  images: { qualities: [75, 90] },
  async redirects() {
    return [
      { source: '/work', destination: '/experience', permanent: true },
      { source: '/services', destination: '/consulting', permanent: true },
    ];
  },
};

export default nextConfig;
