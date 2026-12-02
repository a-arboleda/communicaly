import type { NextConfig } from "next";
import path from "path";

const useTurbopack = process.env.NEXT_DISABLE_TURBOPACK !== "1";

const nextConfig: NextConfig = {
  // Enable type-safe route helpers without experimental flag
  typedRoutes: true,
  // Frameworks, phrasal verbs practice and Videos live together on /tools. Old links keep working;
  // the browser carries a #fragment like /videos#coach-ep-01 across the redirect.
  async redirects() {
    return [
      { source: "/videos", destination: "/tools", permanent: true },
      { source: "/learn", destination: "/tools", permanent: true },
      { source: "/conversation-frameworks", destination: "/tools#frameworks", permanent: true },
      { source: "/conversation-frameworks/:slug", destination: "/tools/frameworks/:slug", permanent: true },
      { source: "/tools/frameworks", destination: "/tools#frameworks", permanent: false },
      { source: "/practice-lab", destination: "/tools/phrasal-verbs", permanent: true },
    ]
  },
  ...(useTurbopack
    ? {
        // Pin Turbopack root to this project to avoid parent lockfile inference
        turbopack: {
          root: path.resolve(__dirname),
        },
      }
    : {}),
};

export default nextConfig;
