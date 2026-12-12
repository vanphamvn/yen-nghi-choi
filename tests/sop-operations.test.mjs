import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
const slugs=["mo-ca","dong-ca","phuc-vu","nguyen-lieu","ve-sinh","su-co","ban-giao-ca"];
const read=p=>readFileSync(resolve(p),'utf8');
test('operational SOP routes, checklist counts and internal links',()=>{const index=read('sop/index.html');for(const slug of slugs){const route='/sop/'+slug+'/';assert.ok(index.includes('href="'+route+'"'));const html=read('sop/'+slug+'/index.html');const count=(html.match(/type="checkbox"/g)||[]).length;assert.ok(count>=5);assert.ok(html.includes('max="'+count+'"'));assert.ok(html.includes('0/'+count));assert.match(html,/Chờ quản lý duyệt tại quầy/);assert.match(html,/Khi nào cần dừng/);assert.match(html,/noindex,nofollow,noarchive/);assert.ok(html.includes('src="/sop/recipe.js"'));for(const match of html.matchAll(/href="(\/sop\/[^"#]*)"/g)){const target=match[1].endsWith('/')?match[1]+'index.html':match[1];assert.ok(existsSync(resolve(target.slice(1))),target);}}assert.equal((index.match(/data-state="[012]"/g)||[]).length,38);});
