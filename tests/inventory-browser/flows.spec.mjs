import {test,expect} from "@playwright/test";
const base="https://wqozawgccgviubuageod.supabase.co";
const day=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const yesterday=()=>{const d=new Date(day()+"T12:00:00Z");d.setUTCDate(d.getUTCDate()-1);return d.toISOString().slice(0,10)};
async function mock(context,db,role="manager"){
 await context.route(base+"/**",async route=>{
  const req=route.request(),u=new URL(req.url()),headers={"access-control-allow-origin":"*","access-control-allow-methods":"GET,POST,PATCH,OPTIONS","access-control-allow-headers":"*"};
  const send=(body,status=200)=>route.fulfill({status,headers,contentType:"application/json",body:JSON.stringify(body)});
  if(req.method()==="OPTIONS")return route.fulfill({status:204,headers});
  if(u.pathname==="/auth/v1/token")return send({access_token:"synthetic-test-token",user:{id:"qa-user"}});
  if(u.pathname==="/auth/v1/logout")return route.fulfill({status:204,headers});
  if(req.headers().authorization!=="Bearer synthetic-test-token")return send({},401);
  if(u.pathname.endsWith("yen_ops_members"))return send([{display_name:"QA Manager",role}]);
  const key=u.pathname.split("yen_inv_")[1];if(!(key in db))return send({},404);
  const eq=[...u.searchParams].filter(([,v])=>v.startsWith("eq."));
  const rows=db[key].filter(r=>eq.every(([k,v])=>String(r[k])===v.slice(3)));
  if(req.method()==="GET")return send(rows);
  const body=req.postDataJSON();
  if(req.method()==="POST"){const r={id:"qa-"+key+"-"+(db[key].length+1),active:true,created_at:new Date().toISOString(),day:day(),status:"draft",...body};if(key==="plans"&&db[key].some(x=>x.item_id===body.item_id&&x.status==="draft"))return send({},409);db[key].push(r);return send([r],201)}
  if(req.method()==="PATCH"){for(const r of rows){Object.assign(r,body);if(key==="plans")r.reviewed_at=new Date().toISOString()}return send(rows)}
  return send({},400)
 });
}
const db=()=>({items:[],counts:[],drinks:[],recipe_lines:[],sales:[],plans:[]});
async function login(page){await page.goto("/sop/inventory/cloud/");await page.locator("#email").fill("qa@example.invalid");await page.locator("#password").fill("synthetic-password");await page.locator("#login button").click()}
const nav=(p,t)=>p.locator('[data-tab="'+t+'"]').click();
const fill=(p,id,k,v)=>p.locator("#"+id+' [name="'+k+'"]').fill(String(v));
async function save(p,id){await p.locator("#"+id+" button[type=submit],#"+id+" button:not([type])").first().click();await expect(p.locator("#message")).toHaveText("Đã lưu cloud.")}
test("local forecast, storage reload, edit, responsive",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/sop/inventory/");await page.locator("#add").click();
 for(const [k,v] of Object.entries({name:"QA Coffee",unit:"kg",stock:1,used:7,days:7,lead:2,cover:5,buffer:1,price:100,freeMin:10}))await page.locator("#"+k).fill(String(v));
 await page.locator("#editor button[type=submit]").click();await expect(page.locator("#items")).toContainText("QA Coffee");await expect(page.locator("#due")).toHaveText("1");await page.reload();await expect(page.locator("#items")).toContainText("QA Coffee");await page.getByRole("button",{name:"Sửa",exact:true}).click();await page.locator("#stock").fill("20");await page.locator("#editor button[type=submit]").click();await expect(page.locator("#due")).toHaveText("0");expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();expect(errors).toEqual([])
});
test("cloud complete workflow and second session sees approved plan",async({page,browser})=>{
 const store=db(),errors=[];page.on("pageerror",e=>errors.push(e.message));await mock(page.context(),store);await login(page);await expect(page.locator("#workspace")).toBeVisible();
 await nav(page,"items");for(const [k,v] of Object.entries({name:"QA Coffee",unit:"kg",price:100,lead:2,cover:5,buffer:1,free_min:10}))await fill(page,"itemForm",k,v);await save(page,"itemForm");await expect(page.locator("#itemList")).toContainText("QA Coffee");
 await nav(page,"counts");await fill(page,"countForm","stock",1);await fill(page,"countForm","used",1);await save(page,"countForm");await expect(page.locator("#countList")).toContainText("QA Coffee");
 await nav(page,"recipes");await fill(page,"drinkForm","name","QA Latte");await save(page,"drinkForm");await fill(page,"recipeForm","qty",0.018);await save(page,"recipeForm");await expect(page.locator("#recipeList")).toContainText("QA Latte");
 await nav(page,"sales");await fill(page,"saleForm","day",yesterday());await fill(page,"saleForm","qty",100);await save(page,"saleForm");
 await nav(page,"overview");await expect(page.locator("#forecasts")).toContainText("Dự báo/ngày: 1 kg");await page.locator("#source").selectOption("recipe");await expect(page.locator("#forecasts")).toContainText("1,8 kg");await page.locator("#source").selectOption("actual");
 page.once("dialog",d=>d.accept());await page.getByRole("button",{name:/Tạo đề xuất/}).click();await expect(page.locator("#message")).toHaveText("Đã lưu đề xuất chờ duyệt.");await nav(page,"plans");await expect(page.locator("#planList")).toContainText("Chờ duyệt");page.once("dialog",d=>d.accept());await page.getByRole("button",{name:"Duyệt",exact:true}).click();await expect(page.locator("#planList")).toContainText("Đã duyệt");
 const context=await browser.newContext({timezoneId:"Asia/Ho_Chi_Minh"});try{await mock(context,store);const p=await context.newPage();await login(p);await expect(p.locator("#workspace")).toBeVisible();await nav(p,"plans");await expect(p.locator("#planList")).toContainText("Đã duyệt")}finally{await context.close()}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();expect(errors).toEqual([]);await page.locator("#logout").click();await expect(page.locator("#login")).toBeVisible();await expect(page.locator("#workspace")).toBeHidden();await expect(page.locator("#planList")).toBeEmpty()
});
test("staff denied access and no inventory API calls",async({page})=>{const calls=[];page.on("request",r=>{if(r.url().includes("/rest/v1/yen_inv_"))calls.push(r.url())});await mock(page.context(),db(),"staff");await login(page);await expect(page.locator("#message")).toContainText("Chỉ quản lý");await expect(page.locator("#workspace")).toBeHidden();expect(calls).toEqual([])});
