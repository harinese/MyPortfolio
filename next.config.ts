import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['172.23.120.11', '172.*.*.*', '192.168.*.*', '10.*.*.*'],
  images: {
    qualities: [75, 85],
  },
};

export default nextConfig;
