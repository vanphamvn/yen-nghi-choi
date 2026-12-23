import { defineConfig } from "@playwright/test";

const external = process.env.SAU_TAM_HINH_BASE_URL;
const port = Number(process.env.SAU_TAM_HINH_PORT || 4320);
export default defineConfig({
  testDir: "./tests",
  testMatch: "sau-tam-hinh.spec.mjs",
  timeout: 60_000,
  retries: 0,
  fullyParallel: true,
  workers: 4,
  outputDir: "test-results/sau-tam-hinh",
  reporter: [["list"], ["html", { outputFolder: "playwright-report/sau-tam-hinh", open: "never" }]],
  use: {
    baseURL: external || "http://127.0.0.1:" + port,
    browserName: "chromium",
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/sau-tam-hinh/",
    reuseExistingServer: false
  }
});
