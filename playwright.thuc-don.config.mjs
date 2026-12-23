import { defineConfig } from "@playwright/test";

const external = process.env.THUC_DON_BASE_URL;
const port = Number(process.env.THUC_DON_PORT || 4541);
export default defineConfig({
  testDir: "./tests",
  testMatch: "thuc-don.spec.mjs",
  timeout: 30_000,
  retries: 0,
  fullyParallel: true,
  workers: 2,
  outputDir: "test-results/thuc-don",
  reporter: [["list"], ["html", { outputFolder: "playwright-report/thuc-don", open: "never" }]],
  use: {
    baseURL: external || "http://127.0.0.1:" + port,
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }, { name: "webkit", use: { browserName: "webkit" } }],
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/thuc-don/",
    reuseExistingServer: false
  }
});
