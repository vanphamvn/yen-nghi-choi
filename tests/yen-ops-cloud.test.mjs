import { readFile } from "node:fs/promises";
import { test } from "node:test";
async function runCloudTests(source){
 const passed=[]; const check=(v,name)=>{if(!v)throw Error(name);passed.push(name)};
 class Params{constructor(o={}){this.o=o}toString(){return Object.entries(this.o).map(([k,v])=>encodeURIComponent(k)+"="+encodeURIComponent(v)).join("&")}}
 function setup(role="staff",allowed=true){
  class Node{constructor(tag="div"){this.tag=tag;this.children=[];this.value="";this.textContent="";this.disabled=false;this.hidden=false;this.checked=false;this.elements=[]}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}querySelectorAll(tag){return this.children.flatMap(n=>[...(n.tag===tag?[n]:[]),...n.querySelectorAll(tag)])}}
  const nodes=new Map(),get=id=>{if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id)};
  const doc={getElementById:get,createElement:t=>new Node(t)};
  get("shift").value="morning-open";get("login").elements=[get("email"),get("password")];get("editor").hidden=true;get("workspace").hidden=true;get("manager").hidden=true;
  const tasks=[{id:"a",label:"A"},{id:"b",label:"B"}];let record=null,conflict=false,offline=false;const requests=[];
  const response=(status,data)=>({ok:status>=200&&status<300,status,text:async()=>data===undefined?"":JSON.stringify(data)});
  async function fetchMock(url,opt){const [path,q=""]=url.replace(/^https:\/\/[^/]+/,"").split("?");const params=Object.fromEntries(q.split("&").filter(Boolean).map(x=>x.split("=").map(decodeURIComponent)));requests.push({path,method:opt.method,params,headers:opt.headers});if(offline)throw Error("Network error");if(path==="/auth/v1/token")return response(200,{access_token:"test-token",user:{id:"test-user"}});if(path==="/auth/v1/logout")return response(200);if(opt.headers.Authorization!=="Bearer test-token")return response(401,{});if(path.endsWith("yen_ops_members"))return response(200,allowed?[{display_name:"Test",role}]:[]);if(path.endsWith("yen_ops_templates"))return response(200,[{shift:"morning-open",version:1,tasks}]);if(path.endsWith("yen_ops_runs")){if(opt.method==="GET")return response(200,record?[record]:[]);if(conflict)return response(200,[]);const body=JSON.parse(opt.body);record={...record,...body,id:"run-1",employee_name:"Test",revision:(record?.revision||0)+1};return response(200,[record])}return response(404,{})}
  new Function("document","window","fetch","confirm","URLSearchParams",source)(doc,{addEventListener(){}},fetchMock,()=>true,Params);
  const login=async()=>{get("email").value="test@example.invalid";get("password").value="synthetic";await get("login").onsubmit({preventDefault(){}})};
  return {get,login,requests,conflict:()=>conflict=true,offline:()=>offline=true,record:()=>record};
 }
 const a=setup();await a.login();check(!a.get("workspace").hidden&&a.get("manager").hidden,"staff login and manager hidden: "+a.get("message").textContent);check(a.get("password").value==="","password cleared");check(a.get("finish").disabled,"incomplete cannot confirm");const boxes=a.get("tasks").querySelectorAll("input");boxes[0].checked=true;boxes[0].onchange();await a.get("save").onclick();check(a.record().checked.length===1&&a.get("saveState").textContent==="Đã lưu trên cloud","draft saved");
 boxes[1].checked=true;boxes[1].onchange();check(!a.get("finish").disabled,"all tasks enable confirmation");await a.get("finish").onclick();check(!!a.record().completed_at&&boxes.every(b=>b.disabled),"confirmed run locked");check(a.requests.some(r=>r.method==="PATCH"&&r.params.revision==="eq.1"),"revision guard on update");await a.get("logout").onclick();check(a.get("workspace").hidden&&a.get("message").textContent==="","empty logout response");
 const b=setup("staff",false);await b.login();check(b.get("workspace").hidden&&b.get("message").textContent.includes("chưa được cấp quyền"),"nonmember rejected");
 const c=setup("manager");await c.login();check(!c.get("manager").hidden,"manager view enabled");check(c.requests.some(r=>r.params.order==="shift.asc,updated_at.desc"),"manager requests daily records");
 const d=setup();await d.login();let db=d.get("tasks").querySelectorAll("input");db[0].checked=true;db[0].onchange();await d.get("save").onclick();db[1].checked=true;db[1].onchange();d.conflict();await d.get("save").onclick();check(d.get("message").textContent.includes("thiết bị khác")&&!d.get("save").disabled,"conflict preserves unsaved changes");
 const e=setup();await e.login();const eb=e.get("tasks").querySelectorAll("input");eb[0].checked=true;eb[0].onchange();e.offline();await e.get("save").onclick();check(e.get("message").className==="error"&&!e.get("save").disabled,"network failure preserves draft");
 const legacy=setup();await legacy.login();legacy.get("shift").value="morning";await legacy.get("load").onclick();check(legacy.get("editor").hidden&&legacy.get("message").textContent.includes("mẫu cũ"),"legacy without existing run does not create new record");
 return passed;
}
test("cloud checklist client with synthetic DOM and mocked API",async()=>{const source=await readFile(new URL("../sop/checklist/cloud/cloud.js",import.meta.url),"utf8");const results=await runCloudTests(source);console.log(results.join("\n"));});
