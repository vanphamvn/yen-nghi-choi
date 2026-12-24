// Local-only static server for the browser tests that play video: Safari refuses a video whose server cannot send a part of a file.
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".webp": "image/webp", ".mp4": "video/mp4", ".m4a": "audio/mp4" };
createServer(async (req, res) => {
  try {
    let file = resolve(root, "." + decodeURIComponent(new URL(req.url, "http://localhost").pathname));
    if (file !== root && !file.startsWith(root + sep)) return res.writeHead(403).end();
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    const { size } = await stat(file), part = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
    const start = part ? +part[1] : 0, end = part && part[2] ? Math.min(+part[2], size - 1) : size - 1;
    if (start > end) return res.writeHead(416, { "Content-Range": "bytes */" + size }).end();
    res.writeHead(part ? 206 : 200, { "Content-Type": types[extname(file)] || "application/octet-stream", "Accept-Ranges": "bytes", "Content-Length": end - start + 1, ...(part && { "Content-Range": `bytes ${start}-${end}/${size}` }) });
    createReadStream(file, { start, end }).on("error", () => res.destroy()).pipe(res);
  } catch { res.writeHead(404).end("Not found"); }
}).listen(Number(process.env.PORT || 4595), "127.0.0.1");
