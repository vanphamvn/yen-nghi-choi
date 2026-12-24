import { defineConfig } from "@playwright/test";

const external = process.env.XAO_BASE_URL;
const port = Number(process.env.XAO_PORT || 4671);
export default defineConfig({
  testDir: "./tests",
  testMatch: "xao.spec.mjs",
  timeout: 45_000,
  retries: 0,
  fullyParallel: true,
  workers: 3,
  outputDir: "test-results/xao",
  reporter: [["list"]],
  use: { baseURL: external || "http://127.0.0.1:" + port, screenshot: "only-on-failure", trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }, { name: "webkit", use: { browserName: "webkit" } }],
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/xao/",
    stdout: "ignore", stderr: "ignore",
    reuseExistingServer: false
  }
});
