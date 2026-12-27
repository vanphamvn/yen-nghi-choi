import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { offline } from '../tools/offline.mjs';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const ORIGIN = 'https://yencafeday.com';
const listed = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(ORIGIN, ''));
const pages = execFileSync('git', ['ls-files', '*.html'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
const hidden = html => /<meta[^>]+name="robots"[^>]+noindex/i.test(html);
// Vercel wraps a source as ^source$ ; this one is already a plain regular expression.
const blocked = JSON.parse(read('vercel.json')).headers.filter(h => h.headers.some(x => x.key === 'X-Robots-Tag'));
const headerHides = path => blocked.some(h => new RegExp('^' + h.source + '$').test(path));

test('every page in the sitemap can be shown by Google', () => {
  assert.ok(listed.includes('/') && listed.includes('/choi/'));
  for (const path of listed) {
    assert.ok(!offline(path), `${path} is offline`);
    const html = read(path.slice(1) + 'index.html');
    assert.ok(!hidden(html), `${path} still has a noindex tag`);
    assert.ok(!headerHides(path), `${path} gets a noindex header`);
    assert.ok(html.includes(`<link rel="canonical" href="${ORIGIN}${path}">`), `${path} canonical`);
  }
});

test('every other page stays hidden on yencafeday.com', () => {
  for (const file of pages) {
    const path = '/' + file.replace(/index\.html$/, '');
    if (listed.includes(path) || offline(path)) continue; // these are not published
    assert.ok(headerHides(path) || hidden(read(file)), `${path} is neither in the sitemap nor hidden`);
  }
  for (const path of ['/admin/hr/', '/admin/hr-shared/', '/sop/', '/sop/checklist/', '/trang-chu.html', '/docs/x.md', '/quet-la/', '/choix/'])
    assert.ok(headerHides(path), path);
});

test('the Netlify copy stays out of search', () => {
  assert.match(read('netlify.toml'), /for = "\/\*"\n {2}\[headers\.values\][^[]*X-Robots-Tag = "noindex/);
});
