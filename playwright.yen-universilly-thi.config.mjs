import { defineConfig } from "@playwright/test";

const external = process.env.UNIVERSILLY_BASE_URL;
const port = Number(process.env.UNIVERSILLY_PORT || 4613);
export default defineConfig({
  testDir: "./tests",
  testMatch: "yen-universilly-thi.spec.mjs",
  timeout: 30_000,
  retries: 0,
  fullyParallel: true,
  workers: 4,
  outputDir: "test-results/yen-universilly-thi",
  reporter: [["list"]],
  use: { baseURL: external || "http://127.0.0.1:" + port, screenshot: "only-on-failure", trace: "retain-on-failure" },
  projects: [{ name: "chrome", use: { browserName: "chromium", channel: "chrome" } }, { name: "webkit", use: { browserName: "webkit" } }],
  webServer: external ? undefined : {
    command: "node tools/serve-range.mjs",
    env: { PORT: String(port) },
    url: "http://127.0.0.1:" + port + "/choi/yen-universilly/thi/",
    reuseExistingServer: false
  }
});
