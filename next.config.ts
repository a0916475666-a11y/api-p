import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/moel-select",
        destination: "/model-select",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
