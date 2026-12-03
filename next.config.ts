import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
      ]
    }];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "shopattersee.com" },
      { protocol: "https", hostname: "www.dresshireau.com.au" },
      { protocol: "https", hostname: "cdn.bsl.com.tr" },
      { protocol: "https", hostname: "www.elahe.in" }
    ]
  }
};

export default nextConfig;
