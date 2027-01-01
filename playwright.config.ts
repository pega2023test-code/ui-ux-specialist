import { defineConfig } from "@playwright/test";

// Uses the installed Google Chrome, so no browser download is needed. ALL_BROWSERS=1 adds the
// engines behind Safari and Firefox; run `npx playwright install webkit firefox` first.
const extra = process.env.ALL_BROWSERS ? [{ name: "webkit", use: { browserName: "webkit" as const } }, { name: "firefox", use: { browserName: "firefox" as const } }] : [];
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: process.env.ALL_BROWSERS ? 2 : 4,
  timeout: process.env.ALL_BROWSERS ? 60_000 : 30_000,
  reporter: "line",
  use: { baseURL: "http://localhost:4180", trace: "retain-on-failure" },
  projects: [{ name: "chrome", use: { channel: "chrome" } }, ...extra],
  webServer: { command: "npx vite build --logLevel error && npx vite preview --port 4180 --strictPort", url: "http://localhost:4180", timeout: 60_000 },
});
