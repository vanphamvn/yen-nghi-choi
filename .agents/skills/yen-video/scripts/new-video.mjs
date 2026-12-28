// A new video project with the next free number, the starter files and its photos.
// node new-video.mjs ten-khong-dau [name=photo[:x,y,w,h]] ...     --trial makes it in a temporary folder, without a number
import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import { execFileSync } from "node:child_process"; import { VIDEOS, stop } from "./common.mjs";
const a = process.argv.slice(2), trial = a.includes("--trial"), [name, ...photos] = a.filter(x => x !== "--trial"), START = path.join(path.dirname(new URL(import.meta.url).pathname), "../starter");
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name || "")) stop("give a name in small letters without accents, like con-hac-nay-hong-bay");
if (!photos.every(p => /^\w+=\d{4}(:\d+,\d+,\d+,\d+)*$/.test(p))) stop("photos look like yard=6784 or yard=6784:x,y,w,h. Other photos: prepare them yourself, see HUONG-DAN.md");
if (!photos.length) photos.push("yard=6784");
const used = () => fs.readdirSync(VIDEOS).concat(fs.existsSync(path.join(VIDEOS, "ke-hoach")) ? [...fs.readdirSync(path.join(VIDEOS, "ke-hoach")).filter(f => f.endsWith(".md")).map(f => fs.readFileSync(path.join(VIDEOS, "ke-hoach", f), "utf8").match(/`(\d{2,3})-[a-z0-9-]+\/?`/g) || [])].flat().map(x => x.slice(1)) : []).map(f => +(f.match(/^(\d{2,3})-/)?.[1] ?? 0)); // folders, and numbers that a plan has already promised
let D; if (trial) D = fs.mkdtempSync(path.join(os.tmpdir(), "yen-video-")) + "/" + name, fs.mkdirSync(D);
else for (let n = Math.max(0, ...used()) + 1; ; n++) { const lock = path.join(os.tmpdir(), "yen-video-number-" + n); try { fs.mkdirSync(lock); } catch { continue; } D = path.join(VIDEOS, `${String(n).padStart(2, "0")}-${name}`); fs.mkdirSync(D); break; } // the lock keeps two sessions from taking the same number
fs.mkdirSync(path.join(D, "out")); for (const f of ["scenes.js", "tieng.py"]) fs.copyFileSync(path.join(START, f), path.join(D, f)); fs.copyFileSync(path.join(START, "timeline.json"), path.join(D, "out/timeline.json"));
const first = photos[0].split("=")[0]; fs.writeFileSync(path.join(D, "scenes.js"), fs.readFileSync(path.join(D, "scenes.js"), "utf8").replaceAll('"yard"', JSON.stringify(first)));
execFileSync("node", [path.join(VIDEOS, "engine/chuan-bi-anh.mjs"), D, ...photos], { stdio: "inherit" });
fs.rmSync(path.join(os.tmpdir(), "yen-video-number-" + +(path.basename(D).match(/^\d+/)?.[0] ?? 0)), { recursive: true, force: true }); // the folder itself holds the number now
console.log(`FOLDER="${D}"\nLook at each photo in anh/ at full size, then draw: node "${path.join(VIDEOS, "engine/record.mjs")}" "${D}" --stills 0.6,3,6`);
