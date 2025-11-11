import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  rewrites: () => {
    return [
      {
        source: "/api/:path*",
        destination: "https://sst.xazna.uz/api/:path*/",
      },

    ];
  },
};

export default nextConfig;
