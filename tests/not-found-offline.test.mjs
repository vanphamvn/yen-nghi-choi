import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { RULES, offline } from '../tools/offline.mjs';
import { allowedSopPath } from '../tools/prune-sop-publish.mjs';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
// what a visitor can open: not the staff pages, the tests, the tools and the notes
const online = files.filter(f => !offline(f) && /\.(html|m?js|css|svg)$/.test(f) && !/^(admin|sop|tests|tools|docs|netlify|\.|playwright)/.test(f) && !f.startsWith('assets/cuc-yen/'));

test('the list reads as .vercelignore does: folders, single files, and the last line that fits', () => {
  for (const path of ['/lab', '/lab/', '/tinh-huong/campaign/', 'choi/xao/game.js', '/choi/xao/?a=1', '/choi/xin/', '/choi/xin/soan-cau/', '/trang-chu.html', '/nha-co-con/li-xi/']) assert.ok(offline(path), path);
  for (const path of ['/', '/choi/', '/choi/index.html', '/choi/xin/xin.css', '/choi/xaoo/', '/nha-co-con/', '/nha-co-con/doc-cho-nghe/', '/soon/']) assert.ok(!offline(path), path);
  for (const { path } of RULES) assert.ok(existsSync(new URL('.' + path, root)), `${path} does not exist`);
});

test('Netlify hides exactly what Vercel does not publish', () => {
  const rules = read('netlify.toml').split('[[redirects]]').slice(1).map(r => Object.fromEntries([...r.split('[[')[0].matchAll(/^ {2}(\w+) = "?([^"\n]+)"?$/gm)].map(([, key, value]) => [key, value])));
  const answer = path => rules.find(r => r.from.endsWith('/*') ? path === r.from.slice(0, -2) || path.startsWith(r.from.slice(0, -1)) : path === r.from); // the first rule that fits
  for (const r of rules) assert.ok(r.force === 'true' && (r.status === '404' ? r.to === '/404.html' : r.status === '200' && r.to === r.from), JSON.stringify(r));
  for (const file of files) for (const path of ['/' + file, '/' + file.replace(/index\.html$/, '')]) assert.equal(path==='/sop'||path.startsWith('/sop/') ? !allowedSopPath(path) : answer(path)?.status === '404', offline(path), path);
  for (const { path } of RULES.filter(r => !r.keep && !/\.html$/.test(r.path) && !r.path.startsWith('/sop'))) for (const end of ['', '/']) assert.equal(answer(path + end)?.status, '404', path + end);
  assert.match(read('netlify.toml'), /node tools\/prune-sop-publish\.mjs/); // SOP files are physically pruned during build
  assert.equal(answer('/trang-chu')?.status, '404'); // Netlify also answers without .html
});

test('no page that is online links to, or needs, something offline', () => {
  assert.ok(online.includes('index.html') && online.includes('choi/nhan-thay-co/page.js') && online.includes('nha-co-con/doc-cho-nghe/page.js'));
  let seen = 0;
  for (const file of online) {
    const words = read(file).replace(/data:[^"')]+/g, '');
    const said = [...words.matchAll(/(?:href|src|poster|content)="([^"\s]+)"|url\(["']?([^"')\s]+)|(?:from|import)\s*\(?\s*["'`]([^"'`$]+)["'`]|["'`](\/(?:choi|nha-co-con|goi-nuoc|season|assets|doc-gi|tim-khac|meo-ngu|ve-mai|quet-la|lab|tinh-huong|soon)\/[^"'`$\s]*)["'`]/g)].map(m => m.slice(1).find(Boolean));
    for (const link of said) {
      const { origin, pathname } = new URL(link, 'https://yencafeday.com/' + file);
      if (!/^https:\/\/yencafeday\.(com|netlify\.app)$/.test(origin) || /^(#|%23)|\$\{|^[\w-]+$/.test(link)) continue;
      seen++;
      assert.ok(!offline(pathname), `${file} → ${link} is offline`);
      if (/\.\w+$/.test(pathname)) assert.ok(existsSync(new URL('.' + pathname, root)), `${file} → ${link} does not exist`);
    }
  }
  assert.ok(seen > 100, `only ${seen} links read`);
});

test('the 404 page uses a real café photo, no mascot, and works under the /lab/ CSP', () => {
  const html = read('404.html');
  assert.doesNotMatch(html, /cục yên|cuc-yen/i);
  assert.doesNotMatch(html, /<style|style="|<script/i); // inline styles are blocked on /lab/* addresses
  for (const [, file] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) assert.ok(existsSync(new URL('..' + file, import.meta.url)), file);
  assert.match(html, /src="\/assets\/quan\//);
  assert.match(html, /<a class="main" href="\/">/);
});
