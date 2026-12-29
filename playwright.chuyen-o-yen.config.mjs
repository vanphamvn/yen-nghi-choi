import { defineConfig } from "@playwright/test";

const external = process.env.CHUYEN_O_YEN_BASE_URL;
const port = Number(process.env.CHUYEN_O_YEN_PORT || 4597);
export default defineConfig({
  testDir: "./tests",
  testMatch: ["chuyen-o-yen.spec.mjs", "chuyen-o-yen-english.spec.mjs"],
  timeout: 45_000,
  retries: 0,
  fullyParallel: true,
  workers: 3,
  outputDir: "test-results/chuyen-o-yen",
  reporter: [["list"]],
  use: { baseURL: external || "http://127.0.0.1:" + port, screenshot: "only-on-failure", trace: "retain-on-failure" },
  // Playwright's own Chromium cannot play MP4, so this one needs the installed Google Chrome.
  projects: [{ name: "chrome", use: { browserName: "chromium", channel: "chrome" } }, { name: "webkit", use: { browserName: "webkit" } }],
  webServer: external ? undefined : {
    command: "node tools/serve-range.mjs",
    env: { PORT: String(port) },
    url: "http://127.0.0.1:" + port + "/choi/chuyen-o-yen/",
    reuseExistingServer: false
  }
});
