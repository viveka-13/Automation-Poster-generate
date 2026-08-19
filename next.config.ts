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

  // Increase body size limit to allow base64 image uploads in Server Actions
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
};

export default nextConfig;
