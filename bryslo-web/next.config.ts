import type { NextConfig } from "next";
import { MOTOR_POINT_URL } from "./lib/demo-sites";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  poweredByHeader: false,
  async redirects() {
    return [{
      source: "/ukazky/autoservis",
      destination: MOTOR_POINT_URL,
      permanent: false,
    }];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
};

export default nextConfig;
