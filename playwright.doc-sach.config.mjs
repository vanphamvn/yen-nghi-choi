import { defineConfig } from "@playwright/test";

const external = process.env.DOC_SACH_BASE_URL;
const port = Number(process.env.DOC_SACH_PORT || 4317);
export default defineConfig({
  testDir: "./tests",
  testMatch: ["doc-sach.spec.mjs", "doc-sach-*.spec.mjs"],
  timeout: 60_000,
  retries: 0,
  fullyParallel: true,
  workers: 4,
  outputDir: "test-results/doc-sach",
  reporter: [["list"], ["html", { outputFolder: "playwright-report/doc-sach", open: "never" }]],
  use: {
    baseURL: external || "http://127.0.0.1:" + port,
    browserName: "chromium",
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/doc-sach/",
    reuseExistingServer: false
  }
});
