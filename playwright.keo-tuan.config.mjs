import { defineConfig } from "@playwright/test";

const external = process.env.KEO_TUAN_BASE_URL;
const port = Number(process.env.KEO_TUAN_PORT || 4581);
export default defineConfig({
  testDir: "./tests",
  testMatch: "keo-tuan.spec.mjs",
  timeout: 60_000,
  retries: 0,
  fullyParallel: true,
  workers: 3,
  outputDir: "test-results/keo-tuan",
  reporter: [["list"]],
  use: {
    baseURL: external || "http://127.0.0.1:" + port,
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }, { name: "webkit", use: { browserName: "webkit" } }],
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/keo-tuan/",
    reuseExistingServer: false
  }
});
