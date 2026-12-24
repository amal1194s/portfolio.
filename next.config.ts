import type { NextConfig } from 'next';

const FRAMER_ORIGIN = 'https://hopeful-champagne-154279.framer.app';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/',
          destination: `${FRAMER_ORIGIN}/`,
        },
        {
          source: '/:path*',
          destination: `${FRAMER_ORIGIN}/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;
