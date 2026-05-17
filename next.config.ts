import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "standalone" is enabled via NEXT_OUTPUT_STANDALONE env var during production build only
  ...(process.env.NEXT_OUTPUT_STANDALONE === "1" ? { output: "standalone" } : {}),
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    '.space-z.ai',
    '.z.ai',
    'localhost',
    '.space-z.ai:3000',
    'preview-chat-f61a8e7a-0ea1-4c25-a872-295f8134d4e5.space-z.ai',
  ],
};

export default nextConfig;
