import { defineConfig } from "@playwright/test";

const baseURL = process.env.TEST_DEV ? "http://localhost:3000" : "http://127.0.0.1:3197";
export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL },
  projects: [
    { name: "movil", use: { hasTouch: true, viewport: { width: 375, height: 812 } } },
    { name: "escritorio", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: process.env.TEST_DEV ? { command: "npm run dev -- --port 3000", url: baseURL, reuseExistingServer: true } : { command: "npm run start -- --hostname 127.0.0.1 --port 3197", url: baseURL },
});

