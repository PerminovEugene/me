import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * The CV versions used to live at `/career/CV`, `/career/CV-v2` and
   * `/career/CV-v3`. Those URLs are already out in the world — sitemap,
   * applications, inboxes — so each one keeps resolving to the version it
   * always pointed at.
   */
  async redirects() {
    return [
      {
        source: "/career/CV",
        destination: "/career/hand-crafted",
        permanent: true,
      },
      {
        source: "/career/CV-v2",
        destination: "/career/full-stack-engineer",
        permanent: true,
      },
      {
        source: "/career/CV-v3",
        destination: "/career/ai-engineer",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
