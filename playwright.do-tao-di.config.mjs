import { defineConfig } from "@playwright/test";

const port = Number(process.env.DO_TAO_DI_PORT || 4836);
export default defineConfig({
  testDir: "./tests",
  testMatch: "do-tao-di.spec.mjs",
  timeout: 45_000,
  retries: 0,
  fullyParallel: true,
  workers: 3,
  outputDir: "test-results/do-tao-di",
  reporter: [["list"]],
  use: { baseURL: "http://127.0.0.1:" + port, screenshot: "only-on-failure", trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }, { name: "webkit", use: { browserName: "webkit" } }],
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/do-tao-di/",
    stdout: "ignore", stderr: "ignore",
    reuseExistingServer: false
  }
});
