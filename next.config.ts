import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/products/carnis-butta",
        destination: "/products/cornice-butta",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;