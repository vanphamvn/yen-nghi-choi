import { defineConfig } from "@playwright/test";

const external = process.env.CO_AI_THAY_BASE_URL;
const port = Number(process.env.CO_AI_THAY_PORT || 4502);
export default defineConfig({
  testDir: "./tests",
  testMatch: ["co-ai-thay.spec.mjs", "doc-sach-wisest-one-in-the-room.spec.mjs"], // the game, and the book it leads to
  timeout: 60_000,
  retries: 0,
  fullyParallel: true,
  workers: 2,
  outputDir: "test-results/co-ai-thay",
  reporter: [["list"], ["html", { outputFolder: "playwright-report/co-ai-thay", open: "never" }]],
  use: {
    baseURL: external || "http://127.0.0.1:" + port,
    browserName: "chromium",
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/co-ai-thay/",
    reuseExistingServer: false
  }
});
