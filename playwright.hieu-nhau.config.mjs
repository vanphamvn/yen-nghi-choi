import { defineConfig } from "@playwright/test";

const external = process.env.HIEU_NHAU_BASE_URL;
const port = Number(process.env.HIEU_NHAU_PORT || 4320);
export default defineConfig({
  testDir: "./tests",
  testMatch: "hieu-nhau.spec.mjs",
  timeout: 60_000,
  retries: 0,
  fullyParallel: true,
  workers: 4,
  outputDir: "test-results/hieu-nhau",
  reporter: [["list"], ["html", { outputFolder: "playwright-report/hieu-nhau", open: "never" }]],
  use: {
    baseURL: external || "http://127.0.0.1:" + port,
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  projects: ["chromium", "webkit"].map(browserName => ({ name: browserName, use: { browserName } })),
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/hieu-nhau/",
    reuseExistingServer: false
  }
});
