import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statički sajt bez servera: `next build` pravi `out/` koji ide na Cloudflare Pages.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
