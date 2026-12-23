import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
const page = readFileSync(new URL('../soon/index.html', import.meta.url), 'utf8');

test('the invitation says the café is open, with the hours', () => {
  assert.ok(page.includes('Quán mở cửa rồi nè.') && page.includes('6:00 – 22:00'));
  assert.doesNotMatch(page, /12[./]12[./]2026|December 12|Còn mấy ngày nữa|almost ready|khai trương/);
});

test('no building site is left in the model', () => {
  assert.doesNotMatch(page, /thang đỏ|lan can tạm|băng keo|groups\.(ladder|rail|frames|loose)/);
});

test('every café photo exists and has a description', () => {
  const photos = [...page.matchAll(/\{ f: '([\w-]+)',[^}]*?alt: '([^']+)'/g)];
  assert.equal(photos.length, 5);
  for (const [, file, alt] of photos) assert.ok(alt && existsSync(new URL(`../assets/quan/${file}.webp`, import.meta.url)), file);
});

test('every scene except the envelope has a still picture for reduced motion', () => {
  const stills = Object.keys(JSON.parse(page.match(/"still": (\{[^}]*\})/)[1]));
  const scenes = [...page.matchAll(/^  \{ id: '(\w+)'(?!, kind: 'env')/gm)].map(m => m[1]);
  assert.deepEqual(stills.sort(), scenes.sort());
});
