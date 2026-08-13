import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow images from external sources used by the poster generation pipeline
  images: {
    dangerouslyAllowLocalIP: true,
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },

  // Server-only packages that should not be bundled for the client
  serverExternalPackages: ['puppeteer', 'sharp'],

  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
