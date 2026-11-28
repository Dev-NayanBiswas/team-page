import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is off so `?team=` / `?layout=` can be read per request.
  // Portraits use plain <img>, so no remote image host config is needed.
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
