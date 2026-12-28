// Shared by the scripts of this skill: where things are, and a small video server.
import { createRequire } from "node:module"; import { execFileSync } from "node:child_process"; import fs from "node:fs"; import http from "node:http"; import path from "node:path"; import os from "node:os";
const HERE = path.dirname(new URL(import.meta.url).pathname);
export const ROOT = path.dirname(execFileSync("git", ["-C", HERE, "rev-parse", "--path-format=absolute", "--git-common-dir"], { encoding: "utf8" }).trim()); // the main folder, also from a worktree
export const VIDEOS = process.env.YEN_VIDEOS || path.join(ROOT, "nghien-cuu/phong-cach-chi-yen-co/video-ban-tre");
export const DONE = path.join(ROOT, "nghien-cuu/video-da-dang");
export const TOOLS = process.env.VIDEO_TOOLS || path.join(os.homedir(), "Documents/GitHub/services/video-tools");
export const PAGE = "choi/chuyen-o-yen/", SITES = ["yencafeday.com", "yencafeday.netlify.app"];
export const playwright = () => createRequire(path.join(ROOT, "package.json"))("@playwright/test");
export const stop = m => { console.error("STOP: " + m); process.exit(1); };
export const info = f => { // length in seconds and whether there is a sound track, read from the mp4 itself
  const b = fs.readFileSync(f), i = b.indexOf("mvhd") + 4; if (i < 4) stop("no video in " + f); const v = b[i], o = i + (v ? 20 : 12);
  return { seconds: (v ? Number(b.readBigUInt64BE(o + 4)) : b.readUInt32BE(o + 4)) / b.readUInt32BE(o), sound: b.includes("soun"), bytes: b.length }; };
export async function serve(dir) { // static files with byte ranges, which WebKit needs for video
  const type = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".mp4": "video/mp4", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml" };
  const s = http.createServer((q, r) => { let f = path.join(dir, decodeURIComponent(q.url.split("?")[0])); if (f.endsWith("/")) f += "index.html"; if (!f.startsWith(dir) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end(); }
    const n = fs.statSync(f).size, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ""), a = m ? +m[1] : 0, b = m && m[2] ? Math.min(+m[2], n - 1) : n - 1;
    r.writeHead(m ? 206 : 200, { "content-type": type[path.extname(f)] || "application/octet-stream", "accept-ranges": "bytes", "content-length": b - a + 1, ...(m && { "content-range": `bytes ${a}-${b}/${n}` }) }); fs.createReadStream(f, { start: a, end: b }).pipe(r); }).listen(0, "127.0.0.1");
  await new Promise(r => s.on("listening", r)); return { url: `http://127.0.0.1:${s.address().port}/`, close: () => { s.closeAllConnections(); s.close(); } }; }
