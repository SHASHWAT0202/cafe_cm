import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Modern formats first; the photography is the heaviest payload on the page.
    formats: ["image/avif", "image/webp"],
    qualities: [70, 80, 88],
  },
  devIndicators: false,
  experimental: {
    optimizePackageImports: ["gsap"],
  },
};

export default nextConfig;
