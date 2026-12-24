import { defineConfig } from "@playwright/test";

const external = process.env.GOI_NUOC_BASE_URL;
const port = Number(process.env.GOI_NUOC_PORT || 4624);
export default defineConfig({
  testDir: "./tests",
  testMatch: ["goi-nuoc.spec.mjs", "nha-co-con.spec.mjs", "di-cho.spec.mjs"],
  timeout: 60_000,
  retries: 0,
  fullyParallel: true,
  workers: 3,
  outputDir: "test-results/goi-nuoc",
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
