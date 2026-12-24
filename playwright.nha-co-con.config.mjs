import { defineConfig } from "@playwright/test";

const external = process.env.NHA_CO_CON_BASE_URL;
const port = Number(process.env.NHA_CO_CON_PORT || 4624);
export default defineConfig({
  testDir: "./tests/nha-co-con",
  testMatch: "*.spec.mjs",
  timeout: 60_000,
  retries: 0,
  fullyParallel: true,
  workers: 3,
  outputDir: "test-results/nha-co-con",
  reporter: [["list"]],
  use: {
    baseURL: external || "http://127.0.0.1:" + port,
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }, { name: "webkit", use: { browserName: "webkit" } }],
  // Never reuse a server: another worktree on the same port would be tested without anyone noticing.
  webServer: external ? undefined : {
    command: "node tools/serve-range.mjs", // Safari asks for sound in parts
    env: { PORT: String(port) },
    url: "http://127.0.0.1:" + port + "/goi-nuoc/",
    reuseExistingServer: false
  }
});
