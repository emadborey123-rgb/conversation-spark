import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Arabic is the default language of the site.
    return [{ source: "/", destination: "/ar", permanent: false }];
  },
};

export default nextConfig;
