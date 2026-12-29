import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.0.183'],
  // 90 keeps small interface text in the product screenshots crisp.
  // The screenshots are 1400px wide, so larger sizes would only repeat the same file under another address.
  images: { qualities: [75, 90], deviceSizes: [640, 750, 828, 1080, 1200, 1400] },
  async redirects() {
    return [
      { source: '/work', destination: '/experience', permanent: true },
      { source: '/services', destination: '/consulting', permanent: true },
    ];
  },
};

export default nextConfig;
