import { defineConfig } from "@playwright/test";

const port = Number(process.env.AI_LAM_GI_PORT || 4873);
export default defineConfig({
  testDir: "./tests",
  testMatch: "ai-lam-gi.spec.mjs",
  timeout: 90_000,
  retries: 0,
  fullyParallel: true,
  workers: 2,
  outputDir: "test-results/ai-lam-gi",
  reporter: [["list"]],
  use: { baseURL: "http://127.0.0.1:" + port, screenshot: "only-on-failure", trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }, { name: "webkit", use: { browserName: "webkit" } }],
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/ai-lam-gi/",
    stdout: "ignore", stderr: "ignore",
    reuseExistingServer: false
  }
});
