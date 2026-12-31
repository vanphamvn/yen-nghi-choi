import { defineConfig } from "@playwright/test";

const external = process.env.MENU_BASE_URL;
const port = Number(process.env.MENU_PORT || 4691);
export default defineConfig({
  testDir: "./tests",
  testMatch: "menu.spec.mjs",
  timeout: 30_000,
  retries: 0,
  fullyParallel: true,
  workers: 4,
  outputDir: "test-results/menu",
  reporter: [["list"]],
  use: { baseURL: external || "http://127.0.0.1:" + port, screenshot: "only-on-failure" },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }, { name: "webkit", use: { browserName: "webkit" } }],
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : { command: "python3 -m http.server " + port + " --bind 127.0.0.1", url: "http://127.0.0.1:" + port + "/menu/", reuseExistingServer: false, stdout: "ignore", stderr: "ignore" }
});
