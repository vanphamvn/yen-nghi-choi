import {validRecord} from '../../admin/hr/model.mjs';
const COOKIE='__Host-yen_hr_session';
const reply=(body,status=200,headers={})=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff',...headers}});
const cookie=(value,maxAge)=>COOKIE+'='+value+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+maxAge;
const tokenFrom=req=>req.headers.get('cookie')?.split(';').map(v=>v.trim()).find(v=>v.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);
export function makeHandler(env,fetcher=fetch){
 return async req=>{
  // Exact host allowlist and explicit staging switch. No production configuration implied.
  const url=new URL(req.url),origin=env.YEN_HR_STAGE_ORIGIN,base=env.YEN_HR_SUPABASE_URL,key=env.YEN_HR_PUBLISHABLE_KEY;
  if(env.YEN_HR_STAGE_ENABLED!=='1'||!origin||url.origin!==origin||!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(base||'')||!key||!key.startsWith('sb_publishable_'))return reply({error:'unconfigured'},503);
  if(req.method==='GET')return reply({ready:true,mode:'staging',authentication:'required'});
  if(req.method!=='POST'||req.headers.get('origin')!==origin||!req.headers.get('content-type')?.startsWith('application/json'))return reply({error:'forbidden'},403);
  let b;try{const raw=await req.text();if(raw.length>24000)return reply({error:'too_large'},413);b=JSON.parse(raw);if(!b||typeof b!=='object'||Array.isArray(b))throw Error();}catch{return reply({error:'invalid'},400);}
  const upstream=async(path,token,body)=>fetcher(base+path,{method:'POST',headers:{apikey:key,'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})},body:JSON.stringify(body),signal:AbortSignal.timeout(10000),redirect:'error'});
  const rpc=async(token,action,params={})=>upstream('/rest/v1/rpc/yen_hr_v1',token,{p_action:action,...params});
  try{
   if(b.action==='login'){
    if(typeof b.email!=='string'||b.email.length>254||typeof b.password!=='string'||b.password.length>256||b.password.length<8)return reply({error:'invalid'},400);
    const auth=await upstream('/auth/v1/token?grant_type=password',null,{email:b.email,password:b.password});
    if(!auth.ok)return reply({error:auth.status===429?'rate_limited':'login_failed'},auth.status===429?429:401);
    const session=await auth.json(),token=session.access_token;
    if(typeof token!=='string'||! /^[A-Za-z0-9_.-]+$/.test(token))return reply({error:'login_failed'},401);
    const check=await rpc(token,'list');if(!check.ok)return reply({error:'not_authorized'},403);
    const data=await check.json();const seconds=Math.min(3600,Math.floor(Number(session.expires_in)||0));if(seconds<1)return reply({error:'login_failed'},401);
    return reply(data,200,{'set-cookie':cookie(token,seconds)});
   }
   if(b.action==='logout')return reply({ok:true},200,{'set-cookie':cookie('',0)});
   const token=tokenFrom(req);if(!token||! /^[A-Za-z0-9_.-]+$/.test(token))return reply({error:'login_required'},401);
   let params={};
   if(b.action==='save'){
    if(!validRecord(b.record)||!Number.isInteger(b.revision)||b.revision<0)return reply({error:'invalid_record'},400);
    params={p_record:b.record,p_revision:b.revision};
   }else if(b.action==='history'||b.action==='delete'){
    if(typeof b.id!=='string'||!/^PV-[A-F0-9]{16}$/.test(b.id))return reply({error:'invalid'},400);
    params={p_id:b.id};if(b.action==='delete'){if(!Number.isInteger(b.revision)||b.revision<1)return reply({error:'invalid'},400);params.p_revision=b.revision;}
   }else if(b.action!=='list')return reply({error:'invalid'},400);
   const response=await rpc(token,b.action,params);
   if(!response.ok)return reply({error:response.status===401?'login_required':response.status===403?'not_authorized':'upstream_failed'},response.status===401||response.status===403?response.status:502,response.status===401||response.status===403?{'set-cookie':cookie('',0)}:{});
   const data=await response.json();return reply(data,data?.conflict?409:200);
  }catch{return reply({error:'unavailable'},503);}
 };
}
export default function(req){return makeHandler(process.env)(req);}
export const config={path:'/api/yen-hr'};
