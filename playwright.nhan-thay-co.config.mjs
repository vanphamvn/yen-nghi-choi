import { defineConfig } from "@playwright/test";

const port = Number(process.env.NHAN_THAY_CO_PORT || 4797);
export default defineConfig({
  testDir: "./tests",
  testMatch: "nhan-thay-co.spec.mjs",
  timeout: 45_000,
  retries: 0,
  fullyParallel: true,
  workers: 2,
  outputDir: "test-results/nhan-thay-co",
  reporter: [["list"]],
  expect: { timeout: 4_000 },
  use: { actionTimeout: 6_000, baseURL: "http://127.0.0.1:" + port, screenshot: "only-on-failure", trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }, { name: "webkit", use: { browserName: "webkit" } }],
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: { command: "python3 -m http.server " + port + " --bind 127.0.0.1", url: "http://127.0.0.1:" + port + "/choi/nhan-thay-co/", stdout: "ignore", stderr: "ignore", reuseExistingServer: false }
});
