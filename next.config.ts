import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/gallery',
        destination: '/products',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
