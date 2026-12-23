import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Dev-only: izinkan HMR saat membuka situs lewat IP Tailscale (100.x.x.x) dari HP.
  allowedDevOrigins: ["100.79.81.46"],
  async headers() {
    return [
      {
        source: "/works/video/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
