import type { NextConfig } from "next";

// the hosts the drink images are served from (Cloudflare R2 public url or a custom domain), IMAGE_HOSTS adds more
const imageHosts = [
  "**.r2.dev",
  ...(process.env.IMAGE_HOSTS ?? "")
    .split(",")
    .map((h) => h.trim())
    .filter(Boolean),
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: imageHosts.map((hostname) => ({ protocol: "https", hostname })),
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // every visitor gets the title and the description in <head>: streamed into <body> (the default for browsers) Lighthouse and SEO tools do not see them
  htmlLimitedBots: /.*/,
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
