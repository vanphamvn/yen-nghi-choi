// Is everything here that a video needs? node check-setup.mjs
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { VIDEOS, TOOLS, ROOT, playwright } from "./common.mjs";
const bad = [], need = (ok, what) => { if (!ok) bad.push(what); }, has = f => fs.existsSync(f);
need(+process.versions.node.split(".")[0] >= 20, "Node 20 or newer");
for (const f of ["HUONG-DAN.md", "engine/record.mjs", "engine/kiem-tra.mjs", "engine/chuan-bi-anh.mjs", "engine/lam.sh", "engine/web", "25122026"]) need(has(path.join(VIDEOS, f)), "video folder: " + path.join(VIDEOS, f));
for (const f of ["bin/make-video", "venv/bin/python"]) need(has(path.join(TOOLS, f)), "render tools: " + path.join(TOOLS, f) + " (or set VIDEO_TOOLS)");
if (!bad.length) { // the engine loads Playwright from the path written in its own files
  const m = fs.readFileSync(path.join(VIDEOS, "engine/record.mjs"), "utf8").match(/"(\/[^"]*playwright\/index\.mjs)"/)?.[1]; need(!m || has(m) || process.env.PLAYWRIGHT_MODULE, "Playwright for the engine: " + m); }
const run = (what, f, ...a) => { try { execFileSync(f, a, { stdio: "pipe" }); } catch { bad.push(what); } };
if (has(path.join(TOOLS, "venv/bin/python"))) run("numpy and soundfile in the Python of the render tools", path.join(TOOLS, "venv/bin/python"), "-c", "import numpy, soundfile");
run("sips (part of macOS)", "which", "sips");
if (has(path.join(ROOT, "node_modules/@playwright/test"))) { const { chromium, webkit } = playwright();
  await Promise.all([[chromium, {}, "Chromium"], [chromium, { channel: "chrome" }, "Google Chrome"], [webkit, {}, "WebKit"]].map(async ([t, o, n]) => { try { await (await t.launch(o)).close(); } catch { bad.push(n + " for Playwright"); } }));
} else bad.push("node_modules/@playwright/test in " + ROOT);
if (bad.length) { console.error("MISSING:\n- " + bad.join("\n- ") + "\nTell the owner; do not work around it."); process.exit(1); }
console.log(`Everything is here.\nVideos are made in: ${VIDEOS}\nRender tools: ${TOOLS}`);
