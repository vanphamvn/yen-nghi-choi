// Hosting build checkout only: prune the published /sop tree. Source stays in Git.
import { readdirSync, rmSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
export const SHIFT_SLUGS = ["morning-open","morning-close","noon-open","noon-close","evening-open","evening-close"];
export const OWNER_SLUG = "chu-quan";
const PUBLISHED_SLUGS = [...SHIFT_SLUGS, OWNER_SLUG, "nguyen-lieu"];
export const SOP_PUBLISHED = new Set(["sop/checklist/index.html", ...PUBLISHED_SLUGS.map(s=>"sop/checklist/"+s+"/index.html")]);
export function allowedSopPath(p) {
  const n=("/"+p).replace(/^\/+/, "").replace(/[?#].*$/, "").replace(/\/+$/, "");
  if(n==="sop/checklist"||PUBLISHED_SLUGS.some(s=>n==="sop/checklist/"+s))return true;
  return SOP_PUBLISHED.has(n);
}
export function pruneSop(root) {
  const dir=path.join(root,"sop");
  for (const file of SOP_PUBLISHED) if(!statSync(path.join(root,file)).isFile())throw Error("Missing checklist: "+file);
  for(const e of readdirSync(dir))if(e!=="checklist")rmSync(path.join(dir,e),{recursive:true,force:true});
  const c=path.join(dir,"checklist");
  for(const e of readdirSync(c))if(e!=="index.html"&&!PUBLISHED_SLUGS.includes(e))rmSync(path.join(c,e),{recursive:true,force:true});
  for(const slug of PUBLISHED_SLUGS)for(const e of readdirSync(path.join(c,slug)))if(e!=="index.html")rmSync(path.join(c,slug,e),{recursive:true,force:true});
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(process.env.NETLIFY!=="true"&&process.env.VERCEL!=="1")throw Error("Refusing to prune source outside hosting build checkout");
  pruneSop(fileURLToPath(new URL("../",import.meta.url)));
  console.log("SOP publish allowlist: 8 employee HTML pages and 1 unlisted owner page.");
}
