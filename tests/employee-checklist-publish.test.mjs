import {test} from "node:test";
import assert from "node:assert/strict";
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join,dirname} from "node:path";
import {execFileSync} from "node:child_process";
import {SOP_PUBLISHED, SHIFT_SLUGS, pruneSop, allowedSopPath} from "../tools/prune-sop-publish.mjs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const blocked=["sop/index.html","sop/cafe/index.html","sop/inventory/cloud/index.html","sop/checklist/cloud/index.html","sop/checklist/legacy/index.html","sop/checklist/morning/index.html","sop/checklist/six-shifts.mjs","sop/checklist/morning-open/private.json","sop/checklist/chu-quan/private.json","sop/unknown/future.html"];
test("prune and gitignore allowlist retain exactly seven staff pages and one owner page",()=>{const dir=mkdtempSync(join(tmpdir(),"yen-sop-"));try{
 const files=[...SOP_PUBLISHED,...blocked];for(const p of files){mkdirSync(join(dir,dirname(p)),{recursive:true});writeFileSync(join(dir,p),"QA");}
 writeFileSync(join(dir,".gitignore"),read(".vercelignore"));execFileSync("git",["init","-q",dir]);const visible=execFileSync("git",["-C",dir,"ls-files","--others","--exclude-standard","sop"],{encoding:"utf8"}).trim().split("\n").sort();
 assert.deepEqual(visible,[...SOP_PUBLISHED].sort());
 pruneSop(dir);const walk=(p)=>readdirSync(join(dir,p),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(p+"/"+e.name):[p+"/"+e.name]);assert.deepEqual(walk("sop").sort(),[...SOP_PUBLISHED].sort());
 for(const p of blocked)assert.equal(allowedSopPath(p),false,p);
 }finally{rmSync(dir,{recursive:true,force:true})}});
test("all six pages have only employee navigation and chat report",()=>{const index=read("sop/checklist/index.html");assert.equal([...index.matchAll(/href="\/sop\/checklist\/[a-z-]+\/"/g)].length,6);for(const s of SHIFT_SLUGS){const h=read("sop/checklist/"+s+"/index.html");assert.match(h,/id="report"/);assert.match(h,/id="copyFallback"/);assert.match(h,/Nhập tên nhân viên trước khi sao chép/);assert.match(h,/Trạng thái: Chưa hoàn thành/);assert.match(h,/yen:shift-checklist:v3:/);assert.doesNotMatch(h,/href="\/sop\/(?!checklist\/(?:index\.html|(?:morning|noon|evening)-(?:open|close)\/|"))/);}});
test("both hosting builds prune unpublished SOP",()=>{assert.equal(JSON.parse(read("vercel.json")).buildCommand,"node tools/prune-sop-publish.mjs");assert.match(read("netlify.toml"),/node tools\/prune-sop-publish\.mjs/)});

test("owner page unlisted, six matching checklists and no remote data calls",()=>{const h=read("sop/checklist/chu-quan/index.html");assert.match(h,/noindex,nofollow,noarchive/);assert.match(h,/yen:owner-checklist:v2:/);assert.match(h,/connect-src 'none'/);assert.match(h,/Kiểm tra nhân viên đã thực hiện:/);const shifts=JSON.parse(h.match(/const shifts=(\[.*?\]);\nconst legacyStaffIndex=/s)[1]);const raw=read("sop/checklist/staff-shifts.mjs");const staff=JSON.parse(raw.slice(raw.indexOf("["),raw.lastIndexOf("]")+1));assert.equal(shifts.length,6);assert.equal(shifts.reduce((n,s)=>n+s.own.length,0),37);assert.equal(shifts.reduce((n,s)=>n+s.checks.flatMap(g=>g.tasks).length,0),95);for(const s of shifts)assert.deepEqual(s.checks.flatMap(g=>g.tasks),staff.find(x=>x.slug===s.slug).tasks.map(t=>t.label));for(const p of ["index.html","sitemap.xml","sop/checklist/index.html",...SHIFT_SLUGS.map(s=>"sop/checklist/"+s+"/index.html")])assert.doesNotMatch(read(p),/\/sop\/checklist\/chu-quan\//);assert.ok(allowedSopPath("/sop/checklist/chu-quan/"));new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1]);});

test("opening shifts explicitly prepare takeaway supplies and cut dine-in straws",()=>{for(const slug of ["morning-open","noon-open","evening-open"]){const h=read("sop/checklist/"+slug+"/index.html");assert.match(h,/id="supplies-takeaway"><span>Chuẩn bị đủ ly, nắp, muỗng, ống hút và bao mang đi/);assert.match(h,/id="supplies-dinein-straws"><span>Cắt ống hút dùng tại quán/);}});
