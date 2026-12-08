import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Playwright tests run their own dev server in a separate build folder, so they can run
  // while a dev server is already running (Next allows one per folder). Unset: ".next".
  distDir: process.env.NEXT_TEST_DIST_DIR || ".next",
  cacheComponents: true,
  partialPrefetching: true,
  // Project instructions live in CLAUDE.md; stop `next dev` from
  // (re)generating AGENTS.md with Next.js agent rules / upgrade reminders.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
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
