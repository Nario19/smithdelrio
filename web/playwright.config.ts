import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3197";
export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL },
  projects: [
    { name: "movil", use: { viewport: { width: 375, height: 812 } } },
    { name: "escritorio", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: { command: "npm run " + (process.env.TEST_DEV ? "dev" : "start") + " -- --hostname 127.0.0.1 --port 3197", url: baseURL },
});

