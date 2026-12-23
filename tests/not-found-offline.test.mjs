import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const OFFLINE = ['lab', 'tinh-huong'];

test('Yên Lab and the visual novel are offline on both hosts', () => {
  const ignored = read('.vercelignore').split('\n').map(l => l.trim());
  const rules = read('netlify.toml').split('[[redirects]]').slice(1).map(r => r.split('[[')[0]);
  for (const dir of OFFLINE) {
    assert.ok(ignored.includes('/' + dir), `.vercelignore: /${dir}`);
    const rule = rules.find(r => r.includes(`from = "/${dir}/*"`)) || '';
    for (const part of ['to = "/404.html"', 'status = 404', 'force = true']) assert.ok(rule.includes(part), `${dir}: ${part}`);
  }
});

test('pages visitors can reach do not link to the offline sections', () => {
  for (const page of ['index.html', 'soon/index.html', 'choi/index.html', 'choi/doc-sach/index.html', '404.html'])
    for (const dir of OFFLINE) assert.ok(!read(page).includes(`href="/${dir}`), `${page} links to /${dir}`);
});

test('the 404 page uses a real café photo, no mascot, and works under the /lab/ CSP', () => {
  const html = read('404.html');
  assert.doesNotMatch(html, /cục yên|cuc-yen/i);
  assert.doesNotMatch(html, /<style|style="|<script/i); // inline styles are blocked on /lab/* addresses
  for (const [, file] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) assert.ok(existsSync(new URL('..' + file, import.meta.url)), file);
  assert.match(html, /src="\/assets\/quan\//);
  assert.match(html, /<a class="main" href="\/">/);
});
