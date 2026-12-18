import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 15 only allows qualities listed here (default was [75] → soft photos).
    qualities: [75, 85, 90, 92, 95, 100],
    // Extra large breakpoints so full-bleed heroes stay sharp on retina / 2K+.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 512],
    // WebP at high quality is consistently sharper than AVIF at the same budget.
    formats: ["image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
