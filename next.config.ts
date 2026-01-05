import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable React Compailer
  reactCompiler: true,

  // Strict mode
  reactStrictMode: true, 

  // Image optimization domains
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.example.com",
      }
    ]
  }
};

export default nextConfig;
