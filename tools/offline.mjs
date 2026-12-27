// What is offline: one list, .vercelignore. Vercel reads it by itself; the tests read it here and check that netlify.toml says the same.
// How to bring a page back: docs/OFFLINE.md
import { readFileSync } from "node:fs";
import { allowedSopPath } from "./prune-sop-publish.mjs";

// "/x" or "/x/*" is offline, "!/x/y.css" stays online although it is inside: another page needs it. The last line that fits decides.
export const RULES = readFileSync(new URL("../.vercelignore", import.meta.url), "utf8").split("\n").map(line => line.trim())
  .filter(line => line && !line.startsWith("#")).map(line => ({ line, keep: line.startsWith("!"), path: line.replace(/^!/, "").replace(/\/\*$/, "") }));
export const offline = path => {
  const at = ("/" + path).replace(/^\/+/, "/").replace(/[?#].*$/, "").replace(/\/(index\.html)?$/, "");
  if(at==="/sop"||at.startsWith("/sop/"))return !allowedSopPath(at);
  return RULES.reduce((off, rule) => at === rule.path || at.startsWith(rule.path + "/") ? !rule.keep : off, false);
};
