import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '**',
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },

  // Strict mode catches potential React issues early
  reactStrictMode: true,

  // Security headers on every response
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Prevents clickjacking — your page can't be embedded in an iframe
          { key: "X-Frame-Options", value: "DENY" },
          // Stops browser from guessing content types
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Controls what data is sent in the Referer header
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Restricts which browser features your site can use
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  }

};

export default nextConfig;
