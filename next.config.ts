import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Keep previously published CV and blog links working after route changes. */
  async redirects() {
    return [
      {
        source: "/career/CV",
        destination: "/career/cv/hand-crafted",
        permanent: true,
      },
      {
        source: "/career/CV-v2",
        destination: "/career/cv/full-stack-engineer",
        permanent: true,
      },
      {
        source: "/career/CV-v3",
        destination: "/career/cv/ai-engineer",
        permanent: true,
      },
      {
        source: "/career/hand-crafted",
        destination: "/career/cv/hand-crafted",
        permanent: true,
      },
      {
        source: "/career/full-stack-engineer",
        destination: "/career/cv/full-stack-engineer",
        permanent: true,
      },
      {
        source: "/career/ai-engineer",
        destination: "/career/cv/ai-engineer",
        permanent: true,
      },
      {
        source: "/articles/:path*",
        destination: "/blog/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
