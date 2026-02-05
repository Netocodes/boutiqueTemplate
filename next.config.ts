import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
        port: "",
        pathname: "/**", // matches any path for this hostname
      },
    ],

    unoptimized: true, // ⛔ disables all domain checks
  },
};

export default nextConfig;
