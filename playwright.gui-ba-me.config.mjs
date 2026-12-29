import { defineConfig } from "@playwright/test";

const external = process.env.GUI_BA_ME_BASE_URL;
const port = Number(process.env.GUI_BA_ME_PORT || 4791);
export default defineConfig({
  testDir: "./tests",
  testMatch: "gui-ba-me.spec.mjs",
  timeout: 45_000,
  retries: 0,
  fullyParallel: true,
  workers: 3,
  outputDir: "test-results/gui-ba-me",
  reporter: [["list"]],
  use: { baseURL: external || "http://127.0.0.1:" + port, screenshot: "only-on-failure", trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }, { name: "webkit", use: { browserName: "webkit" } }],
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "python3 -m http.server " + port + " --bind 127.0.0.1",
    url: "http://127.0.0.1:" + port + "/choi/gui-ba-me/",
    stdout: "ignore", stderr: "ignore",
    reuseExistingServer: false
  }
});
