import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {openVault} from '../../admin/hr/vault.mjs';
const pass='synthetic-hr-test-only';
async function create(page){await page.goto('/admin/hr/');await page.locator('#pass').fill(pass);await page.locator('#confirm-pass').fill(pass);await page.locator('#unlock-button').click();await expect(page.locator('#workspace')).toBeVisible();}
async function unlock(page,p=pass){await page.locator('#pass').fill(p);await page.locator('#unlock-button').click();}
test('draft is encrypted, reloadable and age-adaptive',async({page})=>{await create(page);await page.locator('#new').click();await expect(page.locator('#editor')).toBeVisible();await page.locator('#age').selectOption('minor');await expect(page.locator('#checks input')).toHaveCount(12);await page.locator('[data-check="minor-0"]').check();await page.locator('#age').selectOption('adult');await expect(page.locator('#checks input')).toHaveCount(11);await expect(page.locator('[data-check="minor-0"]')).toHaveCount(0);await page.locator('#s-0').selectOption('5');await page.locator('#evidence').fill('SYNTHETIC_ONLY');await page.locator('#save').click();await expect(page.locator('#save-state')).toContainText('Đã lưu');const envelope=await page.evaluate(()=>localStorage.getItem('yen-hr-encrypted-v1'));expect(envelope).not.toContain('SYNTHETIC_ONLY');await page.reload();await expect(page.locator('#workspace')).toBeHidden();await unlock(page,'wrong-password-test');await expect(page.locator('#status')).toContainText('Không mở');await unlock(page);await expect(page.locator('#workspace')).toBeVisible();await page.locator('#history button').click();await expect(page.locator('#evidence')).toHaveValue('SYNTHETIC_ONLY');await expect(page.locator('#age')).toHaveValue('adult');await expect(page.locator('#s-0')).toHaveValue('5');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);});
test('completion gate, backup and lock',async({page})=>{await create(page);await page.locator('#new').click();await page.locator('#finish').click();await expect(page.locator('#status')).toContainText('Chưa đủ');await page.locator('#age').selectOption('adult');for(let i=0;i<7;i++)await page.locator('#s-'+i).selectOption('5');for(const box of await page.locator('#checks input').all())await box.check();page.once('dialog',d=>d.accept());await page.locator('#finish').click();await expect(page.locator('#save-state')).toContainText('Đã hoàn tất');await page.locator('#filter').selectOption('complete');await expect(page.locator('#history button')).toHaveCount(1);const download=page.waitForEvent('download');await page.locator('#backup').click();expect((await download).suggestedFilename()).toMatch(/^yen-hr-backup-/);await page.locator('#lock').click();await expect(page.locator('#workspace')).toBeHidden();await expect(page.locator('#evidence')).toHaveValue('');await unlock(page);await expect(page.locator('#history button')).toHaveCount(1);});
test('another tab cannot overwrite a newer vault',async({page,context})=>{await create(page);const other=await context.newPage();await other.goto('/admin/hr/');await unlock(other);await expect(other.locator('#workspace')).toBeVisible();await page.locator('#new').click();await expect(page.locator('#save-state')).toContainText('Đã lưu');await expect(other.locator('#status')).toContainText('thay đổi từ tab khác');await other.locator('#new').click();await expect(other.locator('#editor')).toBeHidden();await other.close();});

test('encrypted backup can restore into empty browser and preserve draft; delete persists',async({page,browser})=>{await create(page);await page.locator('#new').click();await expect(page.locator('#editor')).toBeVisible();await page.locator('#age').selectOption('minor');await page.locator('#evidence').fill('RESTORE_SYNTHETIC');await page.locator('#save').click();await expect(page.locator('#save-state')).toContainText('Đã lưu');const pending=page.waitForEvent('download');await page.locator('#backup').click();const backup=await pending;const file=await backup.path();expect(file).toBeTruthy();const isolated=await browser.newContext();try{const restored=await isolated.newPage();await restored.goto(page.url());await restored.locator('#pass').fill(pass);await restored.getByText('Khôi phục từ tệp mã hóa',{exact:true}).click();await restored.locator('#backup-file').setInputFiles(file);await restored.locator('#restore').click();await expect(restored.locator('#workspace')).toBeVisible();await restored.locator('#history button').click();await expect(restored.locator('#evidence')).toHaveValue('RESTORE_SYNTHETIC');await expect(restored.locator('#age')).toHaveValue('minor');restored.once('dialog',d=>d.accept());await restored.locator('#delete-record').click();await expect(restored.locator('#history button')).toHaveCount(0);await restored.locator('#lock').click();await expect(restored.locator('#workspace')).toBeHidden();await unlock(restored);await expect(restored.locator('#workspace')).toBeVisible();await expect(restored.locator('#history button')).toHaveCount(0);}finally{await isolated.close();}});
test('idle timer starts immediately after unlocking',async({page})=>{await page.clock.install();await create(page);await page.clock.fastForward(5*60*1000+1000);await expect(page.locator('#workspace')).toBeHidden();await expect(page.locator('#status')).toContainText('Đã khóa');});

test('a clean stale tab still auto-locks without overwriting the vault', async ({page, context}) => {
  await create(page);
  await expect(page.locator('#new')).toBeFocused();
  const other = await context.newPage();
  await other.clock.install();
  await other.goto('/admin/hr/');
  await unlock(other);
  await expect(other.locator('#workspace')).toBeVisible();
  await page.locator('#new').click();
  await expect(page.locator('#save-state')).toContainText('Đã lưu');
  await expect(other.locator('#status')).toContainText('thay đổi từ tab khác');
  await other.clock.fastForward(5 * 60 * 1000 + 1000);
  await expect(other.locator('#workspace')).toBeHidden();
  await expect(other.locator('#pass')).toBeFocused();
  await unlock(other);
  await expect(other.locator('#history button')).toHaveCount(1);
  await other.close();
});

test('idle lock protects a conflicted draft and offers encrypted recovery', async ({page, context, browser}) => {
  await create(page);
  await page.locator('#new').click();
  await expect(page.locator('#save-state')).toContainText('Đã lưu');
  const originalId = await page.locator('#candidate-id').textContent();
  const other = await context.newPage();
  await other.clock.install();
  await other.goto('/admin/hr/');
  await unlock(other);
  await other.locator('#history button').click();

  await page.locator('#new').click();
  await expect(page.locator('#history button')).toHaveCount(2);
  const newerId = await page.locator('#candidate-id').textContent();
  expect(newerId).not.toBe(originalId);
  await expect(other.locator('#status')).toContainText('thay đổi từ tab khác');
  const saved = await page.evaluate(() => localStorage.getItem('yen-hr-encrypted-v1'));
  const latest = (await openVault(saved, pass)).value.records;
  expect(latest.map(r => r.id)).toEqual([originalId, newerId]);
  await other.locator('#evidence').fill('CONFLICT_RECOVERY_SYNTHETIC');
  await other.locator('#save').click();
  await expect(other.locator('#save-state')).toContainText('Chưa lưu');
  await other.clock.fastForward(5 * 60 * 1000 + 1000);
  await expect(other.locator('#recovery')).toBeVisible();
  await expect(other.locator('#download-recovery')).toBeFocused();
  await expect(other.locator('#workspace')).toBeHidden();
  await expect(other.locator('#unlock')).toBeHidden();
  await expect(other.locator('#evidence')).toHaveValue('');
  expect(await page.evaluate(() => localStorage.getItem('yen-hr-encrypted-v1'))).toBe(saved);

  const pending = other.waitForEvent('download');
  await other.locator('#download-recovery').click();
  const download = await pending;
  expect(download.suggestedFilename()).toMatch(/^yen-hr-recovery-/);
  const file = await download.path();
  expect(file).toBeTruthy();
  const ciphertext = await readFile(file, 'utf8');
  expect(ciphertext).not.toContain('CONFLICT_RECOVERY_SYNTHETIC');
  expect(JSON.parse(ciphertext)).toMatchObject({v:1,ct:expect.any(String)});

  const recoveryContext = await browser.newContext();
  try {
    const recovered = await recoveryContext.newPage();
    await recovered.goto(page.url());
    await recovered.locator('#pass').fill(pass);
    await recovered.getByText('Khôi phục từ tệp mã hóa',{exact:true}).click();
    await recovered.locator('#backup-file').setInputFiles(file);
    await recovered.locator('#restore').click();
    await recovered.locator('#history button').click();
    await expect(recovered.locator('#evidence')).toHaveValue('CONFLICT_RECOVERY_SYNTHETIC');
  } finally {
    await recoveryContext.close();
  }

  other.once('dialog', d => d.dismiss());
  await other.locator('#dismiss-recovery').click();
  await expect(other.locator('#recovery')).toBeVisible();
  other.once('dialog', d => d.accept());
  await other.locator('#dismiss-recovery').click();
  await expect(other.locator('#pass')).toBeFocused();
  await unlock(other);
  await expect(other.locator('#history button')).toHaveCount(2);
  await expect(other.locator('#history')).toContainText(newerId);
  await other.locator('#history .history-row').filter({hasText:originalId}).getByRole('button').click();
  await expect(other.locator('#candidate-id')).toHaveText(originalId);
  await expect(other.locator('#evidence')).toHaveValue('');
  await other.close();
});


test('clearing storage elsewhere invalidates the open vault without recreating it', async ({page, context}) => {
 await create(page); const other=await context.newPage(); await other.goto('/admin/hr/');
 await other.evaluate(()=>localStorage.clear()); await expect(page.locator('#status')).toContainText('thay đổi từ tab khác');
 await page.locator('#new').click(); await expect(page.locator('#editor')).toBeHidden();
 await page.locator('#lock').click(); await expect(page.locator('#workspace')).toBeHidden();
 expect(await page.evaluate(()=>localStorage.getItem('yen-hr-encrypted-v1'))).toBeNull(); await other.close();
});
test('unsupported browser cannot create a vault through implicit form submission', async ({page}) => {
 await page.addInitScript(()=>Object.defineProperty(navigator,'locks',{value:undefined,configurable:true}));
 await page.goto('/admin/hr/'); await expect(page.locator('#status')).toContainText('Không thể dùng kho');
 await page.locator('#pass').fill(pass); await page.locator('#confirm-pass').fill(pass);
 await page.locator('#unlock-form').evaluate(form=>form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));
 await expect(page.locator('#workspace')).toBeHidden(); expect(await page.evaluate(()=>localStorage.getItem('yen-hr-encrypted-v1'))).toBeNull();
});

test('question notes persist, age correction removes only age-specific notes, history search and lock clear',async({page})=>{await create(page);await page.locator('#new').click();await page.locator('#age').selectOption('minor');await page.locator('#question-note').fill('COMMON_SYNTHETIC');await page.locator('#question-status').selectOption('asked');await expect(page.locator('#question-progress')).toContainText('1/14');for(let i=0;i<10;i++)await page.locator('#question-next').click();await expect(page.locator('#question-prompt')).toContainText('Lịch học');await page.locator('#question-note').fill('MINOR_SYNTHETIC');await page.locator('#question-status').selectOption('asked');await page.locator('#save').click();await expect(page.locator('#save-state')).toContainText('Đã lưu');const raw=await page.evaluate(()=>localStorage.getItem('yen-hr-encrypted-v1'));expect(raw).not.toContain('COMMON_SYNTHETIC');await page.reload();await unlock(page);await page.locator('#history button').click();await expect(page.locator('#question-note')).toHaveValue('COMMON_SYNTHETIC');await expect(page.locator('#question-progress')).toContainText('2/14');await page.locator('#age').selectOption('adult');await expect(page.locator('#question-progress')).toContainText('1/14');for(let i=0;i<10;i++)await page.locator('#question-next').click();await expect(page.locator('#question-note')).toHaveValue('');await expect(page.locator('#question-prompt')).toContainText('Bán thời gian');await page.locator('#save').click();await expect(page.locator('#save-state')).toContainText('Đã lưu');await page.locator('#age-filter').selectOption('minor');await expect(page.locator('#history button')).toHaveCount(0);await page.locator('#age-filter').selectOption('adult');await expect(page.locator('#history button')).toHaveCount(1);await page.locator('#history-search').fill('NOT-FOUND');await expect(page.locator('#history button')).toHaveCount(0);await page.locator('#lock').click();await expect(page.locator('#question-note')).toHaveValue('');await expect(page.locator('#history-search')).toHaveValue('');});

test('blocked completion shows what is missing next to the button and jumps to it', async ({page}) => {
  await create(page);
  await page.locator('#new').click();
  const gaps = page.locator('#finish-gaps'), items = gaps.locator('button');
  await expect(gaps).toBeHidden();
  await page.locator('#finish').click();
  await expect(gaps).toBeInViewport({ratio: 1});
  await expect(gaps).toBeFocused();
  await expect(items).toHaveText([/Nhóm tuổi: chưa xác minh/, /còn 7\/7 tiêu chí, tiếp theo là Trung thực/]);
  for (const item of await items.all()) expect((await item.boundingBox()).height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);

  await items.first().click();
  await expect(page.locator('#age')).toBeFocused();
  await expect(page.locator('#age')).toBeInViewport({ratio: 1});
  await page.locator('#age').selectOption('minor');
  await expect(items).toHaveText([/còn 7\/7 tiêu chí/, /Checklist: còn 12\/12 mục/]);

  await page.locator('#s-0').selectOption('4');
  await items.first().click();
  await expect(page.locator('#s-1')).toBeFocused();
  await expect(page.locator('#s-1')).toBeInViewport({ratio: 1});
  for (let i = 1; i < 7; i++) await page.locator('#s-' + i).selectOption('4');
  await page.locator('[data-check="common-0"]').check();
  await expect(items).toHaveText([/Checklist: còn 11\/12 mục/]);
  await items.first().click();
  await expect(page.locator('[data-check="common-1"]')).toBeFocused();

  await page.locator('#lock').click();
  await expect(page.locator('#workspace')).toBeHidden();
  await expect(items).toHaveCount(0);
  await unlock(page);
  await page.locator('#history button').click();
  await expect(gaps).toBeHidden();
  for (const box of await page.locator('#checks input').all()) await box.check();
  page.once('dialog', d => d.accept());
  await page.locator('#finish').click();
  await expect(page.locator('#save-state')).toContainText('Đã hoàn tất');
  await expect(gaps).toBeHidden();
});

test('primary actions inside button rows keep a readable label', async ({page}) => {
  await create(page);
  await page.locator('#new').click();
  const ratios = await page.evaluate(() => {
    const lum = c => { const [r, g, b] = c.match(/[\d.]+/g).slice(0, 3).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
    return ['new', 'finish', 'download-recovery'].map(id => { const s = getComputedStyle(document.getElementById(id)), a = lum(s.color), b = lum(s.backgroundColor); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); });
  });
  for (const ratio of ratios) expect(ratio).toBeGreaterThanOrEqual(4.5);
});
