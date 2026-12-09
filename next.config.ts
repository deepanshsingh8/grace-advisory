import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { crossRegionRedirects } from "./lib/routes";

// AU (default) or NZ — see lib/region.ts.
const REGION = process.env.NEXT_PUBLIC_SITE_REGION === "nz" ? "nz" : "au";

const baseConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // No remote images: the redesign dropped stock photography. Add a
    // remotePatterns entry here if in-house photography is hosted elsewhere.
  },
  // Static-friendly: every page is statically rendered unless it opts out.
  experimental: {
    optimizePackageImports: [],
  },
  async redirects() {
    // The standalone About page was folded back into the home page.
    return [
      { source: "/about", destination: "/#approach", permanent: true },
      // Short-lived single ACL page, replaced by the Credit Licensing pillar.
      { source: "/acl", destination: "/credit-licensing", permanent: true },
      // Pages that only exist on the other country's site → closest local page.
      ...crossRegionRedirects(REGION),
    ];
  },
};

export default function nextConfig(phase: string): NextConfig {
  return {
    ...baseConfig,
    // The AU and NZ dev servers can run side by side (ports 3000 and 3001), so
    // the NZ one gets its own build folder. Production builds always use .next.
    distDir: phase === PHASE_DEVELOPMENT_SERVER && REGION === "nz" ? ".next-nz" : ".next",
  };
}
