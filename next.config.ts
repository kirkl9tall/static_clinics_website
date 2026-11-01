import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  compress: true,
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "next-intl"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.praxen-jerumed.ch" }],
        destination: "https://praxen-jerumed.ch/:path*",
        permanent: true,
      },
      {
        source: "/praxis-team",
        destination: "/de/team",
        permanent: true,
      },
      {
        source: "/praxis-team/",
        destination: "/de/team",
        permanent: true,
      },
      {
        source: "/uber-uns",
        destination: "/de/about",
        permanent: true,
      },
      {
        source: "/uber-uns/",
        destination: "/de/about",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/de/about",
        permanent: true,
      },
      {
        source: "/about/",
        destination: "/de/about",
        permanent: true,
      },
      {
        source: "/kontakt",
        destination: "/de/contact",
        permanent: true,
      },
      {
        source: "/kontakt/",
        destination: "/de/contact",
        permanent: true,
      },
      {
        source: "/en/services/hausarztmedizin",
        destination: "/en/services",
        permanent: true,
      },
      {
        source: "/en/services/hausarztmedizin/",
        destination: "/en/services",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
