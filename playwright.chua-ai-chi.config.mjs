import { defineConfig } from "@playwright/test";

const external = process.env.CHUA_AI_CHI_BASE_URL;
const port = Number(process.env.CHUA_AI_CHI_PORT || 4595);
export default defineConfig({
  testDir: "./tests",
  testMatch: "chua-ai-chi.spec.mjs",
  timeout: 45_000,
  retries: 0,
  fullyParallel: true,
  workers: 3,
  outputDir: "test-results/chua-ai-chi",
  reporter: [["list"]],
  use: { baseURL: external || "http://127.0.0.1:" + port, screenshot: "only-on-failure", trace: "retain-on-failure" },
  // Playwright's own Chromium cannot play MP4, so this one needs the installed Google Chrome.
  projects: [{ name: "chrome", use: { browserName: "chromium", channel: "chrome" } }, { name: "webkit", use: { browserName: "webkit" } }],
  webServer: external ? undefined : {
    command: "node tools/serve-range.mjs",
    env: { PORT: String(port) },
    url: "http://127.0.0.1:" + port + "/choi/chua-ai-chi/",
    reuseExistingServer: false
  }
});
