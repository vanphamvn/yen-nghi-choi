import { defineConfig } from "@playwright/test";

const external = process.env.CON_SOM_CHAN_BASE_URL;
const port = Number(process.env.CON_SOM_CHAN_PORT || 4532);
export default defineConfig({
  testDir: "./tests",
  testMatch: "con-som-chan.spec.mjs",
  timeout: 60_000,
  retries: 0,
  fullyParallel: true,
  workers: 2,
  outputDir: "test-results/con-som-chan",
  reporter: [["list"], ["html", { outputFolder: "playwright-report/con-som-chan", open: "never" }]],
  use: {
    baseURL: external || "http://127.0.0.1:" + port,
    browserName: "chromium",
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/con-som-chan/",
    reuseExistingServer: false
  }
});
