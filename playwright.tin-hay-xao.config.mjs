import { defineConfig } from "@playwright/test";

const external = process.env.TIN_HAY_XAO_BASE_URL;
const port = Number(process.env.TIN_HAY_XAO_PORT || 4318);
export default defineConfig({
  testDir: "./tests",
  testMatch: "tin-hay-xao.spec.mjs",
  timeout: 60_000,
  retries: 0,
  fullyParallel: true,
  workers: 4,
  outputDir: "test-results/tin-hay-xao",
  reporter: [["list"], ["html", { outputFolder: "playwright-report/tin-hay-xao", open: "never" }]],
  use: {
    baseURL: external || "http://127.0.0.1:" + port,
    browserName: "chromium",
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/tin-hay-xao/",
    reuseExistingServer: false
  }
});
