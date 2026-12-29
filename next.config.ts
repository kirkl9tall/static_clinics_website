import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  compress: true,
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "next-intl"],
  },
  images: {
    unoptimized: true,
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
      // Location-specific Verkehrsmedizin redirects
      { source: "/altstetten/verkehrsmedizin", destination: "https://praxis-altstetten.ch/verkehrsmedizin", permanent: true },
      { source: "/altstetten/verkehrsmedizin/", destination: "https://praxis-altstetten.ch/verkehrsmedizin", permanent: true },
      { source: "/de/altstetten/verkehrsmedizin", destination: "https://praxis-altstetten.ch/verkehrsmedizin", permanent: true },
      { source: "/de/altstetten/verkehrsmedizin/", destination: "https://praxis-altstetten.ch/verkehrsmedizin", permanent: true },

      { source: "/seefeld/verkehrsmedizin", destination: "https://www.praxis-seefeld.ch/verkehrsmedizin", permanent: true },
      { source: "/seefeld/verkehrsmedizin/", destination: "https://www.praxis-seefeld.ch/verkehrsmedizin", permanent: true },
      { source: "/de/seefeld/verkehrsmedizin", destination: "https://www.praxis-seefeld.ch/verkehrsmedizin", permanent: true },
      { source: "/de/seefeld/verkehrsmedizin/", destination: "https://www.praxis-seefeld.ch/verkehrsmedizin", permanent: true },

      { source: "/duebendorf/verkehrsmedizin", destination: "https://hausarztpraxis-duebendorf.ch/verkehrsmedizin", permanent: true },
      { source: "/duebendorf/verkehrsmedizin/", destination: "https://hausarztpraxis-duebendorf.ch/verkehrsmedizin", permanent: true },
      { source: "/de/duebendorf/verkehrsmedizin", destination: "https://hausarztpraxis-duebendorf.ch/verkehrsmedizin", permanent: true },
      { source: "/de/duebendorf/verkehrsmedizin/", destination: "https://hausarztpraxis-duebendorf.ch/verkehrsmedizin", permanent: true },

      { source: "/winterthur/verkehrsmedizin", destination: "https://hausarztpraxis-winterthur.ch/verkehrsmedizin", permanent: true },
      { source: "/winterthur/verkehrsmedizin/", destination: "https://hausarztpraxis-winterthur.ch/verkehrsmedizin", permanent: true },
      { source: "/de/winterthur/verkehrsmedizin", destination: "https://hausarztpraxis-winterthur.ch/verkehrsmedizin", permanent: true },
      { source: "/de/winterthur/verkehrsmedizin/", destination: "https://hausarztpraxis-winterthur.ch/verkehrsmedizin", permanent: true },

      { source: "/felsenau/verkehrsmedizin", destination: "https://praxis-felsenau.ch/verkehrsmedizin", permanent: true },
      { source: "/felsenau/verkehrsmedizin/", destination: "https://praxis-felsenau.ch/verkehrsmedizin", permanent: true },
      { source: "/de/felsenau/verkehrsmedizin", destination: "https://praxis-felsenau.ch/verkehrsmedizin", permanent: true },
      { source: "/de/felsenau/verkehrsmedizin/", destination: "https://praxis-felsenau.ch/verkehrsmedizin", permanent: true },

      {
        source: "/:path*",
        has: [{ type: "host", value: "www.praxen-jerumed.ch" }],
        destination: "https://praxen-jerumed.ch/:path*",
        permanent: true,
      },
      // Former walk-in pages: consultations are by appointment only
      { source: "/arzt-ohne-termin-duebendorf", destination: "/de/akuttermin-duebendorf", permanent: true },
      { source: "/arzt-ohne-termin-duebendorf/", destination: "/de/akuttermin-duebendorf", permanent: true },
      { source: "/de/arzt-ohne-termin-duebendorf", destination: "/de/akuttermin-duebendorf", permanent: true },
      { source: "/de/arzt-ohne-termin-duebendorf/", destination: "/de/akuttermin-duebendorf", permanent: true },
      { source: "/en/arzt-ohne-termin-duebendorf", destination: "/en/akuttermin-duebendorf", permanent: true },
      { source: "/en/arzt-ohne-termin-duebendorf/", destination: "/en/akuttermin-duebendorf", permanent: true },
      { source: "/arzt-ohne-termin-winterthur", destination: "/de/akuttermin-winterthur", permanent: true },
      { source: "/arzt-ohne-termin-winterthur/", destination: "/de/akuttermin-winterthur", permanent: true },
      { source: "/de/arzt-ohne-termin-winterthur", destination: "/de/akuttermin-winterthur", permanent: true },
      { source: "/de/arzt-ohne-termin-winterthur/", destination: "/de/akuttermin-winterthur", permanent: true },
      { source: "/en/arzt-ohne-termin-winterthur", destination: "/en/akuttermin-winterthur", permanent: true },
      { source: "/en/arzt-ohne-termin-winterthur/", destination: "/en/akuttermin-winterthur", permanent: true },

      {
        source: "/praxis-team",
        destination: "/de/team",
        permanent: true,
      },
      {
        source: "/gesichtsverjuengung-zuerich",
        destination: "/de/gesichtsverjuengung-anti-aging-zuerich",
        permanent: true,
      },
      {
        source: "/gesichtsverjuengung-zuerich/",
        destination: "/de/gesichtsverjuengung-anti-aging-zuerich",
        permanent: true,
      },
      {
        source: "/anti-aging-behandlung-zuerich",
        destination: "/de/gesichtsverjuengung-anti-aging-zuerich",
        permanent: true,
      },
      {
        source: "/anti-aging-behandlung-zuerich/",
        destination: "/de/gesichtsverjuengung-anti-aging-zuerich",
        permanent: true,
      },
      {
        source: "/professionelle-gesichtsreinigung-zuerich",
        destination: "/de/gesichtsreinigung-zuerich",
        permanent: true,
      },
      {
        source: "/professionelle-gesichtsreinigung-zuerich/",
        destination: "/de/gesichtsreinigung-zuerich",
        permanent: true,
      },
      {
        source: "/tiefenreinigung-gesicht-zuerich",
        destination: "/de/gesichtsreinigung-zuerich",
        permanent: true,
      },
      {
        source: "/tiefenreinigung-gesicht-zuerich/",
        destination: "/de/gesichtsreinigung-zuerich",
        permanent: true,
      },
      {
        source: "/prp-haarbehandlung-zuerich",
        destination: "/de/prp-haare-zuerich",
        permanent: true,
      },
      {
        source: "/prp-haarbehandlung-zuerich/",
        destination: "/de/prp-haare-zuerich",
        permanent: true,
      },
      {
        source: "/prp-haare",
        destination: "/de/prp-haare-zuerich",
        permanent: true,
      },
      {
        source: "/prp-haare/",
        destination: "/de/prp-haare-zuerich",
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
