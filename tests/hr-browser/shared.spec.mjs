import {test,expect} from '@playwright/test';
const endpoint='**/api/yen-hr';
async function mock(page,db,role='owner'){
 let logged=false,expired=false;
 await page.route(endpoint,async route=>{const b=route.request().postDataJSON();const send=(body,status=200)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(body)});
 if(b.action==='login'){logged=true;expired=false;return send({role,records:db.rows});}
 if(b.action==='logout'){logged=false;return send({ok:true});}
 if(!logged||expired)return send({error:'login_required'},401);
 if(b.action==='list')return send({role,records:db.rows});
 if(b.action==='save'){const old=db.rows.find(x=>x.id===b.record.id);if((old?.revision||0)!==b.revision)return send({error:'conflict'},409);const item={id:b.record.id,record:b.record,revision:b.revision+1};db.rows=[item,...db.rows.filter(x=>x.id!==item.id)];return send(item);}
 if(b.action==='history')return send([]);
 if(b.action==='delete')return role==='owner'?send({deleted:true}):send({error:'not_authorized'},403);
 return send({error:'invalid'},400);});
 return ()=>{expired=true;};
}
async function login(page){await page.goto('/admin/hr-shared/');await page.locator('#email').fill('synthetic@example.test');await page.locator('#password').fill('synthetic-test-password');await page.locator('#login button').click();await expect(page.locator('#workspace')).toBeVisible();}
test('two mocked accounts share a draft and stale revision conflicts',async({page,context})=>{const db={rows:[]};await mock(page,db);await login(page);await page.locator('#new').click();await page.locator('#age').selectOption('adult');await page.locator('#evidence').fill('SYNTHETIC_SHARED');await page.locator('#save').click();await expect(page.locator('#save-status')).toContainText('Đã lưu trên máy chủ');const other=await context.newPage();await mock(other,db,'manager');await login(other);await other.locator('#history button').click();await expect(other.locator('#evidence')).toHaveValue('SYNTHETIC_SHARED');await expect(other.locator('#delete')).toBeHidden();await page.locator('#evidence').fill('SYNTHETIC_NEW');await page.locator('#save').click();await expect(page.locator('#save-status')).toContainText('Đã lưu trên máy chủ');await other.locator('#evidence').fill('SYNTHETIC_STALE');await other.locator('#save').click();await expect(other.locator('#save-status')).toContainText('thiết bị khác');expect(db.rows[0].record.evidence).toBe('SYNTHETIC_NEW');other.once('dialog',d=>d.accept());await other.locator('#reload').click();await expect(other.locator('#evidence')).toHaveValue('SYNTHETIC_NEW');expect(await other.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);await other.close();});
test('session expiry hides workspace and clears applicant form',async({page})=>{const db={rows:[]};const expire=await mock(page,db);await login(page);await page.locator('#new').click();await page.locator('#evidence').fill('SYNTHETIC_CLEAR');await page.locator('#save').click();await expect(page.locator('#save-status')).toContainText('Đã lưu trên máy chủ');expire();await page.locator('#refresh').click();await expect(page.locator('#workspace')).toBeHidden();await expect(page.locator('#login')).toBeVisible();await expect(page.locator('#evidence')).toHaveCount(0);await expect(page.locator('#history')).toBeEmpty();await expect(page.locator('#status')).toContainText('hết hạn');});
test('unconfigured API does not display a login or workspace',async({page})=>{await page.route(endpoint,route=>route.fulfill({status:503,contentType:'application/json',body:'{"error":"unconfigured"}'}));await page.goto('/admin/hr-shared/');await expect(page.locator('#status')).toContainText('chưa cấu hình');await expect(page.locator('#login')).toBeHidden();await expect(page.locator('#workspace')).toBeHidden();});
const gapState=page=>page.evaluate(()=>{const p=document.getElementById('finish-gaps');return p&&{hidden:p.hidden,buttons:p.querySelectorAll('button').length};});
const cleared={hidden:true,buttons:0};

test('blocked shared completion lists gaps beside the button and jumps to each field',async({page})=>{
  const db={rows:[]};await mock(page,db);await login(page);await page.locator('#new').click();
  const gaps=page.locator('#finish-gaps'),items=gaps.locator('button');
  await page.locator('#finish').click();
  await expect(gaps).toBeInViewport({ratio:1});
  await expect(gaps).toBeFocused();
  await expect(items).toHaveText([/Nhóm tuổi: chưa xác minh/,/còn 7\/7 tiêu chí, tiếp theo là Trung thực/]);
  for(const item of await items.all())expect((await item.boundingBox()).height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);

  await items.first().click();
  await expect(page.locator('#age')).toBeFocused();
  await expect(page.locator('#age')).toBeInViewport({ratio:1});
  await page.locator('#age').selectOption('minor');
  expect(await gapState(page)).toEqual(cleared);

  await page.locator('#finish').click();
  await expect(gaps).toBeInViewport({ratio:1});
  await expect(items).toHaveText([/còn 7\/7 tiêu chí/,/Checklist: còn 12\/12 mục/]);
  await page.locator('#score-0').selectOption('4');
  await items.first().click();
  await expect(page.locator('#score-1')).toBeFocused();
  await expect(page.locator('#score-1')).toBeInViewport({ratio:1});
  for(let i=1;i<7;i++)await page.locator('#score-'+i).selectOption('4');
  await page.locator('[data-check="common-0"]').check();
  await expect(items).toHaveText([/Checklist: còn 11\/12 mục/]);
  await items.first().click();
  await expect(page.locator('[data-check="common-1"]')).toBeFocused();
  await expect(page.locator('[data-check="common-1"]')).toBeInViewport({ratio:1});
  for(const box of await page.locator('#fields .checklist input').all())await box.check();
  expect(await gapState(page)).toEqual(cleared);

  await expect(page.locator('#save-status')).toContainText('Đã lưu trên máy chủ');
  page.once('dialog',d=>d.accept());
  await page.locator('#finish').click();
  await expect.poll(()=>db.rows[0].record.state).toBe('complete');
  expect(await gapState(page)).toEqual(cleared);
});

test('shared completion gaps clear on record change, deletion, logout, removed record and session expiry',async({page})=>{
  const db={rows:[]};const expire=await mock(page,db);await login(page);
  const saved=()=>expect(page.locator('#save-status')).toContainText('Đã lưu trên máy chủ');
  const block=async()=>{await page.locator('#finish').click();await expect(page.locator('#finish-gaps')).toBeInViewport({ratio:1});};
  await page.locator('#new').click();await saved();
  const first=await page.locator('#record-title').textContent();
  await block();await page.locator('#new').click();
  await expect(page.locator('#record-title')).not.toHaveText(first);
  expect(await gapState(page)).toEqual(cleared);await saved();
  await block();await page.locator('#history button').filter({hasText:first}).click();
  await expect(page.locator('#record-title')).toHaveText(first);
  expect(await gapState(page)).toEqual(cleared);
  await block();page.once('dialog',d=>d.accept());await page.locator('#delete').click();
  await expect(page.locator('#editor')).toBeHidden();
  expect(await gapState(page)).toEqual(cleared);
  await page.locator('#history button').first().click();
  await block();await page.locator('#logout').click();
  await expect(page.locator('#workspace')).toBeHidden();
  expect(await gapState(page)).toEqual(cleared);
  await login(page);await page.locator('#history button').first().click();
  await block();db.rows=[];page.once('dialog',d=>d.accept());await page.locator('#reload').click();
  await expect(page.locator('#editor')).toBeHidden();
  expect(await gapState(page)).toEqual(cleared);
  await page.locator('#new').click();await saved();
  await block();expire();await page.locator('#refresh').click();
  await expect(page.locator('#status')).toContainText('hết hạn');
  expect(await gapState(page)).toEqual(cleared);
});

test('shared completion check answers while an autosave is still in flight',async({page})=>{
  // Wide font: Linux wraps more lines than macOS, and the save then pushed the panel partly off a 320px screen.
  await page.route('**/admin/hr-shared/shared.css',async route=>{const r=await route.fetch();await route.fulfill({response:r,body:await r.text()+'\nbody,button,input,select,textarea{font-family:Verdana,"DejaVu Sans",sans-serif!important}'});});
  const db={rows:[]};await mock(page,db);
  let release;const held=new Promise(r=>release=r);
  await page.route(endpoint,async route=>{if(route.request().postDataJSON().action==='save')await held;await route.fallback();});
  await login(page);await page.locator('#new').click();
  await expect(page.locator('#save-status')).toContainText('Đang lưu');
  await page.locator('#finish').click();
  await expect(page.locator('#finish-gaps')).toBeInViewport({ratio:1});
  release();
  await expect(page.locator('#save-status')).toContainText('Đã lưu trên máy chủ');
  await expect(page.locator('#finish-gaps')).toBeInViewport({ratio:1});
});

test('shared primary actions keep a readable label',async({page})=>{
  await mock(page,{rows:[]});await login(page);await page.locator('#new').click();
  const ratios=await page.evaluate(()=>{
    const lum=c=>{const [r,g,b]=c.match(/[\d.]+/g).slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return .2126*r+.7152*g+.0722*b;};
    return ['#new','#save','#login button'].map(q=>{const s=getComputedStyle(document.querySelector(q)),a=lum(s.color),b=lum(s.backgroundColor);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);});
  });
  for(const ratio of ratios)expect(ratio).toBeGreaterThanOrEqual(4.5);
});
