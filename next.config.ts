import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    const legacyPages = [
      "about",
      "career",
      "case",
      "cctv",
      "certificate",
      "contact",
      "demo",
      "hr-portal",
      "led-displays-images",
      "led-displays-videos",
      "screen",
    ];

    return [
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      ...legacyPages.flatMap((slug) => [
        {
          source: `/pages/${slug}`,
          destination: `/${slug}`,
          permanent: true,
        },
        {
          source: `/pages/${slug}.html`,
          destination: `/${slug}`,
          permanent: true,
        },
      ]),
    ];
  },
};

export default nextConfig;
