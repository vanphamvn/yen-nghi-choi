import { defineConfig } from "@playwright/test";

const external = process.env.NHO_MAY_BASE_URL;
const port = Number(process.env.NHO_MAY_PORT || 4522);
export default defineConfig({
  testDir: "./tests",
  testMatch: "nho-may.spec.mjs",
  timeout: 150_000, // one test plays the whole game; on a busy computer that takes over a minute
  retries: 0,
  fullyParallel: true,
  workers: 2,
  outputDir: "test-results/nho-may",
  reporter: [["list"], ["html", { outputFolder: "playwright-report/nho-may", open: "never" }]],
  use: {
    baseURL: external || "http://127.0.0.1:" + port,
    browserName: "chromium",
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/nho-may/",
    reuseExistingServer: false
  }
});
