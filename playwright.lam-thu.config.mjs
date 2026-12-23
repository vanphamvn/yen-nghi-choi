import { defineConfig } from "@playwright/test";

const external = process.env.LAM_THU_BASE_URL;
const port = Number(process.env.LAM_THU_PORT || 4542);
export default defineConfig({
  testDir: "./tests",
  testMatch: ["lam-thu.spec.mjs", "doc-sach-range.spec.mjs"], // the game and the book it leads to
  timeout: 60_000,
  retries: 0,
  fullyParallel: true,
  workers: 2,
  outputDir: "test-results/lam-thu",
  reporter: [["list"], ["html", { outputFolder: "playwright-report/lam-thu", open: "never" }]],
  use: {
    baseURL: external || "http://127.0.0.1:" + port,
    browserName: "chromium",
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/lam-thu/",
    reuseExistingServer: false
  }
});
