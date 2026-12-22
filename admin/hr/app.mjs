import {QUESTIONS,CRITERIA,CHECKS,EXTRA,DECISIONS,ROLES,allowedChecks,total,validRecord,blankRecord,interviewQuestions,questionProgress,retainCommonAnswers,completionGaps} from "./model.mjs";
import {derive,newSalt,seal,openVault,parseEnvelope} from "./vault.mjs";
const $=id=>document.getElementById(id),STORE="yen-hr-encrypted-v1",MAX_RECORDS=250;let key=null,salt=null,records=[],current=null,raw=null,dirty=false,timer=null,idle=null,queue=Promise.resolve(),busy=false,locked=true,conflict=false,pending=0,recoveryBackup=null,supported=false;
let questionIndex=0;
const status=m=>$("status").textContent=m;const now=()=>new Date().toISOString();const labelAge=a=>a==="minor"?"15–17 tuổi":a==="adult"?"Từ đủ 18 tuổi":"Chưa xác minh";const id=()=>"PV-"+Array.from(crypto.getRandomValues(new Uint8Array(8)),v=>v.toString(16).padStart(2,"0")).join("").toUpperCase();
const read=()=>localStorage.getItem(STORE);function validStore(v){return v&&v.schema===1&&Array.isArray(v.records)&&v.records.length<=MAX_RECORDS&&v.records.every(validRecord)&&new Set(v.records.map(r=>r.id)).size===v.records.length;}
function validate(v){if(!validStore(v))throw Error("Dữ liệu kho không hợp lệ.");return v.records;}
function refreshLock(){$("recovery").hidden=!locked||!recoveryBackup;$("unlock").hidden=!locked||Boolean(recoveryBackup);if(recoveryBackup)return;const exists=Boolean(read());$("unlock-title").textContent=exists?"Mở kho đã có":"Tạo kho mã hóa";$("unlock-button").textContent=exists?"Mở kho":"Tạo kho";$("confirm-label").hidden=exists;$("confirm-pass").hidden=exists;$("confirm-pass").required=!exists;$("restore").disabled=exists||busy;$("unlock-button").disabled=busy;}
function activate(k,s,v,r){const validated=validate(v);key=k;salt=s;records=validated;raw=r;locked=false;conflict=false;current=null;dirty=false;$("pass").value="";$("confirm-pass").value="";$("unlock").hidden=true;$("workspace").hidden=false;$("lock").hidden=false;$("editor").hidden=true;drawHistory();status("Kho đã mở. Dữ liệu chỉ trên thiết bị này.");$("new").focus();}
function clearMemory(){clearTimeout(timer);clearTimeout(idle);queue=Promise.resolve();pending=0;locked=true;key=null;salt=null;records=[];current=null;raw=null;dirty=false;conflict=false;$("editor").hidden=true;$("workspace").hidden=true;$("lock").hidden=true;$("history").replaceChildren();$("checks").replaceChildren();$("extra").replaceChildren();$("question-note").value="";$("question-status").value="pending";$("question-title").textContent="";$("question-prompt").textContent="";$("question-hint").textContent="";$("question-progress").textContent="";$("review-questions").textContent="";$("question-progress-bar").value=0;$("history-search").value="";$("age-filter").value="all";$("filter").value="all";$("history-count").textContent="";questionIndex=0;$("candidate-id").textContent="";$("schedule").value="";$("evidence").value="";$("age").value="";$("role").value="Chưa chốt";$("decision").value="Chưa quyết định";for(let i=0;i<7;i++)$("s-"+i).value="";$("total").textContent="";$("check-progress").textContent="";hideGaps();$("age-note").textContent="";$("save-state").textContent="";$("unlock").hidden=false;$("pass").value="";$("confirm-pass").value="";refreshLock();}
function touch(){if(locked||busy)return;clearTimeout(idle);idle=setTimeout(()=>lock(),5*60*1000);}
const exclusive=fn=>navigator.locks.request(STORE+"-write",{mode:"exclusive"},fn);
async function writeSnapshot(snapshot){return exclusive(async()=>{if(locked||conflict||!key)throw Error("Kho đang khóa hoặc có xung đột.");if(read()!==raw){conflict=true;throw Error("Kho đã thay đổi ở tab khác. Không ghi đè; sao lưu bản hiện có rồi mở lại.");}const next=await seal(key,salt,{schema:1,records:snapshot});if(read()!==raw){conflict=true;throw Error("Kho đã thay đổi ở tab khác. Không ghi đè.");}localStorage.setItem(STORE,next);raw=next;});}
function flush(){clearTimeout(timer);if(locked||!dirty)return queue.then(()=>!conflict,()=>false);const snapshot=structuredClone(records);dirty=false;pending++;queue=queue.catch(()=>{}).then(async()=>{await writeSnapshot(snapshot);if(!dirty){$("save-state").textContent="Đã lưu mã hóa trên thiết bị · "+new Date().toLocaleTimeString("vi-VN");drawHistory();}}).catch(e=>{dirty=true;$("save-state").textContent="Chưa lưu: "+e.message;status(e.message);throw e;}).finally(()=>{pending--;});return queue.then(()=>true,()=>false);}
function changed(){dirty=true;$("save-state").textContent="Đang chờ tự lưu…";clearTimeout(timer);timer=setTimeout(()=>{void flush();},400);}
async function lock(){
 if(locked||busy)return;
 busy=true;
 $("workspace").inert=true;$("workspace").hidden=true;
 const ok=dirty?await flush():await queue.then(()=>!dirty,()=>false);
 if(!ok&&dirty){
  try{recoveryBackup=await seal(key,salt,{schema:1,records:structuredClone(records)});}
  catch{recoveryBackup=null;}
 }
 clearMemory();$("workspace").inert=false;busy=false;refreshLock();
 if(recoveryBackup){
  status("Đã khóa kho. Bản chưa lưu có thể tải xuống dưới dạng tệp mã hóa.");
  $("download-recovery").focus();
 }else{
  status(ok?"Đã khóa kho. Mở lại bằng mật khẩu.":"Đã khóa nhưng không tạo được tệp khôi phục. Bản đã lưu trước đó không bị thay đổi.");
  $("pass").focus();
 }
}
function downloadBackup(data,kind){
 const a=document.createElement("a"),u=URL.createObjectURL(new Blob([data],{type:"application/json"}));
 a.href=u;a.download="yen-hr-"+kind+"-"+new Date().toISOString().slice(0,10)+".json";
 a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);
}
$("download-recovery").addEventListener("click",()=>{
 if(!recoveryBackup)return;
 downloadBackup(recoveryBackup,"recovery");
 status("Đã yêu cầu tải tệp. Kiểm tra tệp trong mục Tải về trước khi tiếp tục.");
});
$("dismiss-recovery").addEventListener("click",()=>{
 if(!recoveryBackup||!confirm("Tiếp tục sẽ xóa bản khôi phục tạm khỏi tab này. Chỉ xác nhận nếu đã giữ tệp hoặc chấp nhận bỏ thay đổi chưa lưu."))return;
 recoveryBackup=null;refreshLock();status("Kho vẫn khóa. Mở lại để xem bản đã lưu mới nhất.");$("pass").focus();
});
$("unlock-form").addEventListener("submit",async e=>{e.preventDefault();if(!supported||busy||recoveryBackup)return;busy=true;refreshLock();const pass=$("pass").value;try{const existing=read();if(existing){const a=await openVault(existing,pass);activate(a.key,a.salt,a.value,existing);}else{if(pass!==$("confirm-pass").value)throw Error("Hai mật khẩu không khớp.");const s=newSalt(),k=await derive(pass,s);const v={schema:1,records:[]},r=await seal(k,s,v);await exclusive(()=>{if(read()!==null)throw Error("Kho vừa được tạo ở tab khác.");localStorage.setItem(STORE,r);});activate(k,s,v,r);}}catch(e){status("Không mở/tạo được kho. Kiểm mật khẩu, định dạng và quyền lưu trữ.");$("pass").value="";$("confirm-pass").value="";}finally{busy=false;refreshLock();if(!locked)touch();}});
$("restore").addEventListener("click",async()=>{if(!supported||busy||recoveryBackup||read()!==null)return;const file=$("backup-file").files[0],pass=$("pass").value;if(!file||file.size>4000000){status("Chọn tệp mã hóa hợp lệ (tối đa 4 MB).");return;}busy=true;refreshLock();try{const r=await file.text();parseEnvelope(r);const a=await openVault(r,pass);validate(a.value);await exclusive(()=>{if(read()!==null)throw Error("Kho đã tồn tại.");localStorage.setItem(STORE,r);});activate(a.key,a.salt,a.value,r);$("backup-file").value="";}catch(e){status("Không khôi phục được. Kiểm tệp và mật khẩu gốc.");$("pass").value="";$("confirm-pass").value="";}finally{busy=false;refreshLock();if(!locked)touch();}});
function drawHistory(){const box=$("history");box.replaceChildren();const query=$("history-search").value.trim().toUpperCase();const matches=records.filter(r=>($("filter").value==="all"||r.state===$("filter").value)&&($("age-filter").value==="all"||r.age===$("age-filter").value)&&r.id.includes(query)).sort((a,b)=>b.updated.localeCompare(a.updated));$("history-count").textContent=matches.length+" / "+records.length+" hồ sơ";if(!matches.length){box.textContent="Chưa có hồ sơ phù hợp.";return;}for(const r of matches){const row=document.createElement("div");row.className="history-row";const info=document.createElement("div"),name=document.createElement("strong"),line=document.createElement("p"),meta=document.createElement("p"),b=document.createElement("button");name.textContent=r.id;line.textContent=labelAge(r.age)+" · "+r.role+" · "+(total(r.scores)===null?"Chưa đủ điểm":total(r.scores)+"/100");meta.className="small";meta.textContent=(r.state==="draft"?"Bản nháp":"Hoàn tất")+" · "+r.decision+" · "+new Date(r.updated).toLocaleString("vi-VN");info.append(name,line,meta);b.className="btn secondary";b.type="button";b.textContent="Mở";b.addEventListener("click",async()=>{if(await flush())edit(r.id);});row.append(info,b);box.append(row);}}
function edit(recordId){if(locked||busy)return;current=records.find(r=>r.id===recordId)||null;if(!current)return;questionIndex=0;hideGaps();$("editor").hidden=false;$("candidate-id").textContent=current.id;$("age").value=current.age;$("role").value=current.role;$("schedule").value=current.schedule;$("evidence").value=current.evidence;$("decision").value=current.decision;current.scores.forEach((n,i)=>$("s-"+i).value=n===null?"":String(n));renderAge();renderQuestion();renderSummary();$("save-state").textContent=current.state==="complete"?"Đã hoàn tất; chỉnh sửa sẽ chuyển về bản nháp.":"Bản nháp · thay đổi tự lưu."; $("editor").scrollIntoView({block:"start"});}
function renderAge(){if(!current)return;const a=current.age;$("age-note").textContent=a==="minor"?"Ưu tiên phụ quầy, phục vụ, công việc an toàn đã duyệt; kiểm quy định riêng, người đại diện và người hướng dẫn.":a==="adult"?"Hồ sơ thông thường, vị trí theo năng lực và đào tạo.":"Xác minh nhóm tuổi trước khi hoàn tất.";const extra=$("extra");extra.replaceChildren();if(EXTRA[a]){const h=document.createElement("h4"),ul=document.createElement("ul");h.textContent="Câu hỏi bổ sung theo tuổi";for(const q of EXTRA[a]){const li=document.createElement("li");li.textContent=q;ul.append(li);}extra.append(h,ul);}const box=$("checks");box.replaceChildren();for(const group of ["common",a,"end"].filter(g=>CHECKS[g])){for(const [i,txt] of CHECKS[group].entries()){const label=document.createElement("label"),b=document.createElement("input"),s=document.createElement("span");b.type="checkbox";b.checked=current.checks.includes(group+"-"+i);b.dataset.check=group+"-"+i;s.textContent=txt;label.append(b,s);box.append(label);}}}
function renderSummary(){if(!current)return;const t=total(current.scores);$("total").textContent=t===null?"Chưa đủ điểm":t+"/100";$("check-progress").textContent=current.checks.length+"/"+allowedChecks(current.age).length+" mục đã kiểm."+(current.age?"":" Chưa chọn nhóm tuổi.");if(!$("finish-gaps").hidden)renderGaps();}
function hideGaps(){$("finish-gaps").hidden=true;$("finish-gaps-list").replaceChildren();}
function renderGaps(){
 const g=completionGaps(current),items=[];
 if(g.age)items.push(["Nhóm tuổi: chưa xác minh. Chọn trước để hiện đủ checklist.",()=>$("age")]);
 if(g.scores.length)items.push(["Điểm: còn "+g.scores.length+"/"+CRITERIA.length+" tiêu chí, tiếp theo là "+CRITERIA[g.scores[0]].title.split(" · ")[0]+".",()=>$("s-"+g.scores[0])]);
 if(g.checks.length)items.push(["Checklist: còn "+g.checks.length+"/"+allowedChecks(current.age).length+" mục.",()=>$("checks").querySelector('[data-check="'+g.checks[0]+'"]')]);
 if(!items.length){hideGaps();return false;}
 $("finish-gaps-list").replaceChildren(...items.map(([text,target])=>{const li=document.createElement("li"),b=document.createElement("button");b.type="button";b.className="btn secondary";b.textContent=text;b.addEventListener("click",()=>{if(locked||busy)return;const field=target();field.focus({preventScroll:true});field.scrollIntoView({block:"center"});});li.append(b);return li;}));
 $("finish-gaps").hidden=false;return true;
}
function update(){if(!current||locked||busy)return;const a=$("age").value;if(a!==current.age){current.age=a;current.checks=current.checks.filter(x=>x.startsWith("end-"));current.answers=retainCommonAnswers(current.answers);questionIndex=0;renderAge();renderQuestion();}current.role=$("role").value;current.schedule=$("schedule").value;current.evidence=$("evidence").value;current.decision=$("decision").value;current.scores=CRITERIA.map((_,i)=>$("s-"+i).value===""?null:Number($("s-"+i).value));current.checks=[...$("checks").querySelectorAll("input:checked")].map(b=>b.dataset.check);current.updated=now();current.state="draft";renderSummary();changed();}
function renderQuestion(){
 if(!current)return;
 const questions=interviewQuestions(current.age);questionIndex=Math.max(0,Math.min(questionIndex,questions.length-1));
 const q=questions[questionIndex],v=current.answers?.[q.id]||{status:"pending",note:""};
 $("question-title").textContent=q.title;$("question-prompt").textContent=q.q;$("question-hint").textContent=q.hint;
 $("question-note").value=v.note;$("question-status").value=v.status;
 $("question-prev").disabled=questionIndex===0;$("question-next").disabled=questionIndex===questions.length-1;
 renderQuestionProgress();
}
function renderQuestionProgress(){
 const p=questionProgress(current);
 $("question-progress").textContent="Câu "+(questionIndex+1)+"/"+p.total+" · Đã ghi nhận "+p.done+"/"+p.total;
 $("question-progress-bar").max=p.total;$("question-progress-bar").value=p.done;
 $("review-questions").textContent=p.done+"/"+p.total+" câu đã ghi nhận (đã hỏi hoặc bỏ qua có lý do).";
}
function updateAnswer(e){
 if(!current||locked||busy)return;
 const q=interviewQuestions(current.age)[questionIndex],note=$("question-note").value;
 let state=$("question-status").value;
 if(state==="skipped"&&!note.trim()){state="pending";$("question-status").value=state;status("Ghi lý do trước khi chọn Bỏ qua.");}
 current.answers||={};current.answers[q.id]={status:state,note};
 current.updated=now();current.state="draft";renderQuestionProgress();changed();
}
for(const type of ["input","change"]){$("editor").addEventListener(type,e=>{if(e.target.id==="question-note"||e.target.id==="question-status")updateAnswer(e);else update();});}
for(const [id,delta] of [["question-prev",-1],["question-next",1]])$(id).addEventListener("click",()=>{if(!current||locked||busy)return;questionIndex+=delta;renderQuestion();$("question-prompt").focus();});

$("new").addEventListener("click",async()=>{if(busy||locked||!(await flush())||busy||locked)return;if(records.length>=MAX_RECORDS){status("Kho đạt giới hạn 250 lượt; sao lưu và rà soát trước khi thêm.");return;}const r=blankRecord(id(),now());records.push(r);edit(r.id);changed();await flush();drawHistory();});
$("filter").addEventListener("change",drawHistory);$("age-filter").addEventListener("change",drawHistory);$("history-search").addEventListener("input",drawHistory);$("lock").addEventListener("click",()=>void lock());
$("save").addEventListener("click",async()=>{if(await flush())drawHistory();});
$("finish").addEventListener("click",async()=>{if(!current||locked||busy)return;if(renderGaps()){status("Chưa đủ nhóm tuổi, điểm hoặc checklist; hãy lưu nháp.");$("finish-gaps").focus({preventScroll:true});$("finish-gaps").scrollIntoView({block:"nearest"});return;}const p=questionProgress(current);if(p.done<p.total&&!confirm("Còn "+(p.total-p.done)+" câu chưa ghi nhận. Vẫn hoàn tất phiếu? Chỉ xác nhận khi có đủ bằng chứng đánh giá."))return;current.state="complete";current.updated=now();changed();if(await flush()){drawHistory();$("save-state").textContent="Đã hoàn tất và lưu mã hóa. Không phải phê duyệt nhận việc.";status("Đã lưu phiếu hoàn tất.");}});
$("delete-record").addEventListener("click",async()=>{if(!current||locked||busy||!confirm("Xóa lượt này khỏi kho? Bản sao lưu cũ vẫn có thể chứa hồ sơ."))return;const old=current.id;records=records.filter(r=>r.id!==old);current=null;$("editor").hidden=true;changed();if(await flush())drawHistory();});
$("backup").addEventListener("click",async()=>{if(locked||busy||!(await flush())||locked||busy||!raw)return;downloadBackup(raw,"backup");status("Đã tạo tệp mã hóa. Kiểm tra tệp tải xuống và giữ mật khẩu riêng.");});
document.addEventListener("pointerdown",touch);document.addEventListener("keydown",touch);window.addEventListener("pageshow",e=>{if(e.persisted&&!locked)void lock();});window.addEventListener("beforeunload",e=>{if(dirty||pending||recoveryBackup){e.preventDefault();e.returnValue="";}});window.addEventListener("storage",e=>{if(!locked&&e.storageArea===localStorage&&(e.key===null||(e.key===STORE&&e.newValue!==raw))){conflict=true;status("Có thay đổi từ tab khác; không ghi đè. Đóng tab này sau khi xử lý bản nháp.");}});
try{if(window.top!==window.self||!window.isSecureContext||!crypto.subtle||!navigator.locks)throw Error("Mở trang trực tiếp qua HTTPS, trình duyệt cần Web Crypto và Web Locks để tránh ghi đè giữa tab.");const probe=STORE+"-probe";localStorage.setItem(probe,"1");localStorage.removeItem(probe);supported=true;refreshLock();status("Sẵn sàng tạo hoặc mở kho mã hóa.");}catch(e){status("Không thể dùng kho trên trình duyệt này. "+e.message);}
