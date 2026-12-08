import { defineConfig, devices } from "@playwright/test";

// A dedicated port: tests never attach to a dev server you run on 3000, or its API.
const PORT = 3100;

/**
 * End-to-end tests run against the Next.js dev server. AGENT_MOCK=true keeps the
 * support chat's agent in demo mode, so the tests never reach the real agent. The API
 * is the stub in e2e/support/stub-api.mjs.
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: [
    // Stands in for the NestJS API, so the chat save path can be tested (see e2e/support/stub-api.mjs).
    {
      command: "node e2e/support/stub-api.mjs",
      url: "http://localhost:4010/__saved",
      reuseExistingServer: true,
    },
    {
      command: `npm run dev -- -p ${PORT}`,
      url: `http://localhost:${PORT}`,
      // Always start a fresh server: its environment (API_URL) is set here, not by a server already running.
      reuseExistingServer: false,
      env: {
        AGENT_MOCK: "true",
        API_URL: "http://localhost:4010",
        API_KEY: "test-key",
        // A separate build folder, so this server does not clash with a dev server you run.
        NEXT_TEST_DIST_DIR: ".next-e2e",
      },
    },
  ],
});
