import type { NextConfig } from "next";

const AGENT_LINKS = [
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
];

// Same pages as the matcher in src/proxy.ts
const PAGES = [
  "/",
  "/car-rental-with-driver",
  "/airport-transfer",
  "/bali-tours",
  "/atv-rafting",
  "/water-sports",
  "/about",
  "/contact",
  "/terms",
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    // Each page also has a Markdown version at the same URL (see src/proxy.ts)
    return PAGES.map((source) => ({
      source,
      headers: [
        {
          key: "Link",
          value: [...AGENT_LINKS, `<${source}>; rel="alternate"; type="text/markdown"`].join(", "),
        },
        { key: "Vary", value: "Accept" },
      ],
    }));
  },
};

export default nextConfig;
