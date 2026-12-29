import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // the page used to be called the capability statement
  async redirects() {
    return [{ source: '/capability-statement', destination: '/portfolio', permanent: true }];
  },
};

export default nextConfig;
