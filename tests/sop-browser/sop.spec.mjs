import {test,expect} from '@playwright/test';
import {readdirSync} from 'node:fs';

// Not walked here: HR pages (tests/hr-browser) and the separate checklist/ and inventory/ apps, which have their own
// styles and known small links. Remove them from this list once those are fixed.
const ELSEWHERE=/^(phong-van|tuyen-dung|nhan-vien-|danh-gia-nhan-vien|noi-quy|checklist|inventory)/;
const pages=readdirSync('sop',{recursive:true}).map(p=>String(p).replaceAll('\\','/')).filter(p=>p.endsWith('index.html')&&!ELSEWHERE.test(p)).map(p=>'/sop/'+p.replace('index.html','')).sort();
const only=(info,name)=>test.skip(info.project.name!==name,'one project is enough');

// Runs in the page: layout, text contrast and touch targets as rendered.
function audit(){
 const out=[],visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&!e.closest('.sr,.skip,svg')};
 const name=e=>e.tagName.toLowerCase()+' "'+(e.textContent||e.id||e.name||'').trim().slice(0,40)+'"';
 const root=document.documentElement;// clientWidth: mobile emulation widens innerWidth to fit overflowing content.
 if(root.scrollWidth>root.clientWidth)out.push('page overflows: '+root.scrollWidth+' > '+root.clientWidth);
 const rgba=c=>{const m=c.match(/[\d.]+/g).map(Number);return[m[0],m[1],m[2],m[3]??1]},over=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1);
 const lum=c=>{const[r,g,b]=c.slice(0,3).map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
 const background=e=>{const stack=[];for(let x=e;x;x=x.parentElement){const c=rgba(getComputedStyle(x).backgroundColor);if(c[3])stack.push(c);if(c[3]===1)break}return stack.reverse().reduce((acc,c)=>over(c,acc),[255,255,255,1])};
 const ratio=(color,bg)=>{const a=lum(over(rgba(color),bg)),b=lum(bg);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
 for(const e of document.querySelectorAll('body *')){
  if(!visible(e)||e.matches('option,script,noscript')||e.closest(':disabled'))continue;
  if([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())){const s=getComputedStyle(e),size=parseFloat(s.fontSize),large=size>=24||(size>=18.66&&Number(s.fontWeight)>=700),r=ratio(s.color,background(e));if(r<(large?3:4.5))out.push('contrast '+r.toFixed(2)+' '+name(e));if(size<14&&!e.matches('.key i'))out.push('text under 14px: '+size+' '+name(e))}// .key i: label drawn on the Wega button
  if(e.placeholder){const r=ratio(getComputedStyle(e,'::placeholder').color,background(e));if(r<4.5)out.push('placeholder contrast '+r.toFixed(2)+' '+name(e))}
 }
 for(const e of document.querySelectorAll('a,button,input,select,summary')){
  if(!visible(e))continue;
  // A link inside a sentence is exempt; a paragraph holding only links is not.
  const block=e.closest('p,li,span');if(e.tagName==='A'&&getComputedStyle(e).display==='inline'&&block&&[...block.childNodes].some(n=>n!==e&&!n.contains(e)&&n.nodeName!=='A'&&/[\p{L}\d]/u.test(n.textContent)))continue;
  const box=(e.matches('[type=checkbox],[type=radio]')&&e.closest('label')||e).getBoundingClientRect();if(box.width<43.5||box.height<43.5)out.push('target '+Math.round(box.width)+'x'+Math.round(box.height)+' '+name(e));
 }
 for(const e of document.querySelectorAll('[type=checkbox],[type=radio]')){if(!visible(e))continue;const b=e.getBoundingClientRect(),t=e.closest('label')?.querySelector('span')?.getBoundingClientRect();if(b.width>30||b.height>30||t&&t.left<b.right)out.push('checkbox not beside its text: '+name(e.closest('label')||e))}
 for(const e of document.querySelectorAll('.alert+.jump'))if(e.getBoundingClientRect().top-e.previousElementSibling.getBoundingClientRect().bottom<8)out.push('banner touches the buttons below it');
 return [...new Set(out)];
}

// Six groups share one browser page each; every page is still checked and named in the failure.
const GROUPS=6;
for(let g=0;g<GROUPS;g++)test(`page walk ${g+1}/${GROUPS}`,async({page})=>{
 let errors=[];page.on('console',m=>m.type()==='error'&&errors.push(m.text()));page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>r.status()>=400&&errors.push(r.status()+' '+r.url()));
 for(const path of pages.filter((_,i)=>i%GROUPS===g)){errors=[];
  await page.goto(path);await page.evaluate(()=>document.querySelectorAll('details').forEach(d=>{d.open=true}));
  for(const id of ['sample','ice-example','cost-example','dash-example','quiz-grade'])if(await page.locator('#'+id).count())await page.locator('#'+id).click();
  expect.soft(await page.evaluate(audit),path).toEqual([]);expect.soft(errors,path+' console').toEqual([]);
 }
});

test('internal links, anchors and assets resolve',async({request},info)=>{only(info,'desktop');const seen=new Map(),broken=[];
 const load=async p=>{if(!seen.has(p)){const r=await request.get(p);seen.set(p,{ok:r.ok(),body:/html/.test(r.headers()['content-type']||'')?await r.text():''})}return seen.get(p)};
 for(const from of pages){const {body}=await load(from);for(const [,ref] of body.matchAll(/(?:href|src|value)="([^"]+)"/g)){if(!/^(\/|#|\.)/.test(ref))continue;if(ref.startsWith('.'))broken.push(from+' relative '+ref);const u=new URL(ref,'http://x'+from),t=await load(u.pathname);if(!t.ok||u.hash&&!t.body.includes('id="'+u.hash.slice(1)+'"'))broken.push(from+' → '+ref)}}
 expect(pages.length).toBeGreaterThanOrEqual(55);expect(broken).toEqual([]);});

test('catalog search ignores accents, spacing and hyphens; filters keep their pill style',async({page})=>{await page.goto('/sop/');const count=async q=>{await page.locator('#search').fill(q);return Number((await page.locator('#result').textContent()).split(' ')[0])};
 expect(await count('đào')).toBe(6);expect(await count('DAO')).toBe(6);expect(await count('tra  dao ')).toBe(1);expect(await count('cacao')).toBe(2);expect(await count('ca-cao')).toBe(2);expect(await count('khong co mon nay')).toBe(0);await expect(page.locator('#empty')).toBeVisible();expect(await count('')).toBe(38);
 for(const [state,n] of [['1',18],['0',19],['2',1],['all',38]]){const pill=page.locator(`[data-filter="${state}"]`);await pill.click();await expect(page.locator('#result')).toHaveText(n+' / 38 mục');await expect(pill).toHaveCSS('background-color','rgb(36, 60, 53)');await expect(pill).toHaveCSS('color','rgb(255, 255, 255)')}});

test('recipe checklist counts and resets',async({page})=>{await page.goto('/sop/ca-phe/ca-phe-muoi/');for(const b of await page.locator('.checklist input').all())await b.check();await expect(page.locator('#count')).toHaveText('5/5 · Hoàn tất kiểm tra');await page.locator('#reset').click();await expect(page.locator('#count')).toHaveText('0/5');});

const fill=async(page,values)=>{for(const [selector,v] of Object.entries(values))await page.locator(selector).fill(String(v))};
test('capacity: hand-worked estimate, confirmation required, exact stage times',async({page})=>{await page.goto('/sop/cong-suat/');await expect(page.locator('#review .intro')).toContainText('Cần đo đủ các giai đoạn');await expect(page.locator('#review-form input[required]')).toHaveCount(5);const f='#estimate-form ',go=page.locator(f+'[type=submit]'),out=page.locator('#calc-result');
 await fill(page,{[f+'[name=referenceCups]']:12,[f+'[name=referenceMinutes]']:30,[f+'[name=cups]']:20,[f+'[name=queueMinutes]']:7,[f+'[name=bufferPercent]']:10});await go.click();await expect(out).toHaveText('Chưa có ước tính.');
 await page.locator('[name=comparable]').check();await go.click();await expect(out).toContainText('24 ly/giờ. Ước tính cơ sở: 57 phút. Có dự phòng: 62 phút.');await fill(page,{[f+'[name=cups]']:21});await expect(out).toHaveText('Chưa có ước tính.');
 const r='#review-form ',times=v=>fill(page,Object.fromEntries(['total','waiting','prep','production','qc'].map((n,i)=>[r+`[name=${n}]`,v[i]])));await times([.3,.1,.2,0,0]);await page.locator(r+'[type=submit]').click();await expect(page.locator('#review-result')).toContainText('chưa phân loại: 0 phút');await times([50,10,10,30,5]);await page.locator(r+'[type=submit]').click();await expect(page.locator('#review-result')).toContainText('vượt thời gian thực tế');});

test('stock: hand-worked order, exact cover, zero, huge and invalid input',async({page})=>{await page.goto('/sop/du-bao-nguyen-lieu/');const keys=['used','days','cover','factor','extra','onhand','incoming','buffer','pack'],run=async v=>{await fill(page,Object.fromEntries(keys.map((k,i)=>['#'+k,v[i]])));await page.locator('#stock-form [type=submit]').click()};
 await run([21,6,4,1.5,2,5,3,1,2.5]);await expect(page.locator('#need')).toHaveText('23 kg');await expect(page.locator('#shortfall')).toHaveText('16 kg');await expect(page.locator('#buy')).toHaveText('17,5 kg');
 await run([.1,1,1,1,0,.3,0,.2,5]);await expect(page.locator('#buy')).toHaveText('0 kg');await expect(page.locator('#calc-status')).toContainText('Chưa cần nhập thêm');
 await run([0,1,1,1,0,0,0,0,1]);await expect(page.locator('#buy')).toHaveText('0 kg');await run([1e9,1,366,10,0,0,0,0,.000001]);await expect(page.locator('#calc-status')).toContainText('quá lớn');await expect(page.locator('#calc-result')).toBeHidden();
 await run([-1,1,1,1,0,0,0,0,1]);await expect(page.locator('#calc-result')).toBeHidden();});

test('cost: hand-worked cup, thousands hint, forgotten ingredient, negative margin, reset',async({page})=>{await page.goto('/sop/gia-von/');const add=async(name,price,amount,portion,yieldPct)=>{await fill(page,{'#ingredient':name,'#price':price,'#amount':amount,'#portion':portion,'#yield':yieldPct});await page.locator('#ingredient-form [type=submit]').click()},calc=()=>page.locator('#cost-form [type=submit]').click(),status=page.locator('#cost-status');
 for(const id of ['price','sale'])await expect(page.locator('label',{has:page.locator('#'+id)})).toContainText('không gõ 50.000');
 await fill(page,{'#sale':28000});await calc();await expect(status).toHaveText('Cần ít nhất một thành phần.');
 await add('Trái cây giả định',50000,1000,80,80);await expect(page.locator('#ingredient-list')).toContainText('5.000 đ');await expect(page.locator('#ingredient-list')).toContainText('giá mua 50.000 đ');
 await fill(page,{'#packaging':1500,'#variable':500,'#fee':2});
 await fill(page,{'#ingredient':'Sữa giả định','#price':30000});await calc();await expect(status).toContainText('chưa bấm “Thêm nguyên liệu”');await expect(page.locator('#cost-result')).toBeHidden();
 await fill(page,{'#ingredient':'','#price':''});await calc();for(const [id,v] of [['ingredients-total','5.000 đ'],['direct-total','6.500 đ'],['variable-total','7.560 đ'],['contribution','20.440 đ'],['food-rate','23,21%'],['contribution-rate','73%']])await expect(page.locator('#'+id)).toHaveText(v);
 await fill(page,{'#sale':28});await expect(page.locator('#cost-result')).toBeHidden();await calc();await expect(status).toContainText('Lãi góp âm');
 await add('Không',5,0,1,100);await expect(page.locator('.management-row')).toHaveCount(1);await page.locator('#cost-reset').click();await expect(page.locator('.management-row')).toHaveCount(0);
 await page.locator('#cost-example').click();await expect(page.locator('#contribution')).toHaveText('17.000 đ');
 await add('W'.repeat(80),1e9,.000001,1e9,.01);await calc();await expect(page.locator('#cost-result')).toBeVisible();expect(await page.evaluate(audit)).toEqual([]);});

test('dashboard: hand-worked period, no sample, impossible counts',async({page})=>{await page.goto('/sop/dashboard/');const keys=['days','orders','drinks','remakes','timedOrders','totalMinutes','largeOrders','largeMinutes','complaints','stockouts'],run=async v=>{await fill(page,Object.fromEntries(keys.map((k,i)=>['#'+k,v[i]])));await page.locator('#dash-form [type=submit]').click()};
 await run([5,100,150,3,40,300,4,100,1,2]);for(const [id,v] of [['ordersPerDay','20'],['drinksPerDay','30'],['avgOrder','7,5'],['avgLarge','25'],['remakesPer100','2'],['timingCoverage','40%'],['complaintsPer100','1'],['stockoutsPerDay','0,4']])await expect(page.locator('#'+id)).toHaveText(v);
 await run([1,0,0,0,0,0,0,0,0,0]);await expect(page.locator('#avgOrder')).toHaveText('Chưa có dữ liệu');await run([1,5,5,0,6,6,0,0,0,0]);await expect(page.locator('#dash-result')).toBeHidden();await run([1.5,5,5,0,5,6,0,0,0,0]);await expect(page.locator('#dash-result')).toBeHidden();});

test('large order: thresholds, QC bounds, text stays text, limit and clear',async({page})=>{await page.goto('/sop/don-hang-lon/');const add=async(i,qty,variant='')=>{await page.locator('#drink').selectOption({index:i});await fill(page,{'#variant':variant,'#qty':qty});await page.locator('#add-line [type=submit]').click()},notice=page.locator('#notice');
 await add(1,9);await expect(notice).toContainText('Dưới 10 ly');await add(7,1,'<b>ít đá</b>');await expect(notice).toContainText('Đơn từ 10 ly');await expect(page.locator('.order-line').nth(1)).toContainText('<b>ít đá</b>');await expect(page.locator('.order-line').nth(1)).toContainText('Món chưa chốt');await add(2,10);await expect(notice).toContainText('Đơn từ 20 ly');
 const line=page.locator('.order-line').nth(1),plus=line.getByRole('button',{name:/^Tăng/});await plus.click();await expect(plus).toBeDisabled();await expect(page.locator('#order-count')).toHaveText('1/20');
 for(const bad of [0,1.5,1000])await add(1,bad);await expect(page.locator('.order-line')).toHaveCount(3);for(let i=0;i<10;i++)await add(1,999);await expect(notice).toContainText('vượt giới hạn 9999');await expect(page.locator('#order-count')).toHaveText('1/9011');await add(3,1,'W'.repeat(100));expect(await page.evaluate(audit)).toEqual([]);
 page.once('dialog',d=>d.dismiss());await page.locator('#clear-order').click();await expect(page.locator('#order-count')).toHaveText('1/9012');page.once('dialog',d=>d.accept());await page.locator('#clear-order').click();await expect(page.locator('#order-count')).toHaveText('0/0');});

test('training: progress and quiz score',async({page})=>{await page.goto('/sop/dao-tao/');await page.locator('#quiz-grade').click();await expect(page.locator('#quiz-result')).toHaveText('Đúng 0/6 · Đã trả lời 0/6');for(const q of await page.locator('#quiz fieldset').all())await q.locator(`input[value="${await q.getAttribute('data-correct')}"]`).check();await page.locator('#quiz-grade').click();await expect(page.locator('#quiz-result')).toHaveText('Đúng 6/6 · Đã trả lời 6/6');for(const c of await page.locator('#lo-trinh [type=checkbox]').all())await c.check();await expect(page.locator('#train-count')).toContainText('16/16');});
