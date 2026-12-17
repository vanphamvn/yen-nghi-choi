import {forecast,offset,distance} from "./model.mjs";
const avg=a=>a.reduce((s,n)=>s+n,0)/a.length;
export function latestCounts(rows){const m=new Map();for(const r of rows){const k=r.item_id+"|"+r.day,old=m.get(k);if(!old||r.created_at>old.created_at||(r.created_at===old.created_at&&r.id>old.id))m.set(k,r)}return [...m.values()]}
export function recipeUsage(lines,sales,itemId){const map=new Map(lines.filter(l=>l.item_id===itemId).map(l=>[l.drink_id,Number(l.qty)])),out=new Map();for(const s of sales){if(!map.has(s.drink_id))continue;const day=out.get(s.day)||new Map();day.set(s.drink_id,Number(s.qty));out.set(s.day,day)}return [...out].filter(([,day])=>day.size===map.size).map(([day,values])=>({day,used:[...values].reduce((n,[id,qty])=>n+qty*map.get(id),0)}))}
export function demandEstimate(observations,day){
 const m=new Map();for(const x of observations)if(typeof x.used==="number"&&Number.isFinite(x.used)&&x.used>=0&&distance(x.day,day)>=1&&distance(x.day,day)<=28)m.set(x.day,x.used);
 const all=[...m].map(([day,used])=>({day,used})),recent=all.filter(x=>distance(x.day,day)<=7);if(!all.length)return null;
 const base=avg(all.map(x=>x.used)),recentAvg=recent.length?avg(recent.map(x=>x.used)):base;
 const trend=recent.length>=3&&all.length>=7&&base>0?Math.min(1.5,Math.max(.67,recentAvg/base)):1;
 const weekday=new Date(day+"T12:00:00Z").getUTCDay(),same=all.filter(x=>new Date(x.day+"T12:00:00Z").getUTCDay()===weekday);
 // Blend same-weekday signal only with two or more observations. Sparse observations are not zeroes.
 const typical=same.length>=2?(base+avg(same.map(x=>x.used)))/2:base;
 return {daily:typical*trend,base,recent:recentAvg,trend,samples:all.length,weekdaySamples:same.length,confidence:all.length>=14?"Khá":all.length>=7?"Trung bình":"Ít dữ liệu"};
}
export function analyze(item,counts,lines,sales,day,source="actual"){
 const own=latestCounts(counts.filter(c=>c.item_id===item.id&&c.day<=day)).sort((a,b)=>b.day.localeCompare(a.day));const latest=own[0];if(!latest)return {reason:"Chưa kiểm kho"};
 const observed=own.filter(x=>x.used!==null&&x.used!==undefined).map(x=>({day:offset(x.day,-1),used:Number(x.used)}));
 const estimated=recipeUsage(lines,sales,item.id);
 const demand=demandEstimate(source==="recipe"?estimated:observed,day);
 if(!demand)return {latest,reason:source==="recipe"?"Chưa có số bán và định mức phù hợp":"Chưa ghi nhận lượng dùng thực tế"};
 if(latest.day!==day)return {latest,demand,reason:"Tồn kho chưa cập nhật hôm nay"};
 const x={stock:Number(latest.stock),used:demand.daily,days:1,lead:Number(item.lead),cover:Number(item.cover),buffer:Number(item.buffer),factor:Number(latest.factor),pack:Number(item.pack),incoming:Number(latest.incoming),arrival:latest.arrival||"",freeMin:Number(item.free_min),price:item.price===null?null:Number(item.price)};
 return {latest,demand,result:forecast(x,day),source};
}
