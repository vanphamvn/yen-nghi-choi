export const LIMIT=366;
export function offset(day,n){const d=new Date(day+"T12:00:00Z");if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==day)throw new RangeError("Ngày không hợp lệ");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
export function distance(a,b){return Math.round((Date.parse(b+"T12:00:00Z")-Date.parse(a+"T12:00:00Z"))/86400000)}
const valid=(n,max=1e9)=>typeof n==="number"&&Number.isFinite(n)&&n>=0&&n<=max;
const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
function roundPacks(q,p){const ratio=q/p,near=Math.round(ratio);return q<=1e-9?0:near>0&&Math.abs(ratio-near)<=Number.EPSILON*Math.max(1,ratio)*4?near:Math.ceil(ratio)}
export function forecast(x,day){
 offset(day,0);
 if(!valid(x.stock)||!valid(x.used)||!integer(x.days,1,90)||!integer(x.lead,0,90)||!integer(x.cover,1,90)||!integer(x.buffer,0,30)||!valid(x.factor,10)||x.factor<=0||!valid(x.pack)||x.pack<0.000001||!valid(x.incoming)||!valid(x.freeMin)||!(x.price===null||valid(x.price)))throw new RangeError("Kiểm tra tồn kho, lượng dùng, thời gian, đơn vị và giá.");
 if(x.incoming>0&&(!x.arrival||!Number.isFinite(distance(day,x.arrival))||offset(x.arrival,0)!==x.arrival||distance(day,x.arrival)<0))throw new RangeError("Hàng đang về phải có ngày đến từ ngày kiểm kho trở đi.");
 const demand=x.used/x.days*x.factor, arrival=x.incoming>0?distance(day,x.arrival):Infinity;
 const balance=t=>x.stock+(arrival<t||arrival===0?x.incoming:0)-demand*t;
 // t is the end of day t-1; incoming is available at beginning of its stated date.
 let firstShort=null;for(let t=1;t<=LIMIT;t++){if(balance(t)<-1e-9){firstShort=t-1;break}}
 const due=firstShort!==null?Math.max(0,firstShort-x.lead-x.buffer):null;
 const horizon=x.lead+x.cover+x.buffer;
 let deficit=0,preArrivalGap=false;for(let t=1;t<=horizon;t++){const b=balance(t);if(t<=x.lead&&b< -1e-9)preArrivalGap=true;if(t>x.lead)deficit=Math.max(deficit,-b)}
 const packs=roundPacks(Math.max(0,deficit),x.pack),buy=packs*x.pack;
 if(!Number.isSafeInteger(packs)||!Number.isFinite(buy))throw new RangeError("Số lượng quá lớn, kiểm tra đơn vị.");
 const urgent=firstShort!==null&&firstShort<x.lead;
 const orderNow=due===0||preArrivalGap;
 const freePacks=x.freeMin>0?roundPacks(x.freeMin,x.pack):0,freeBuy=Math.max(buy,freePacks*x.pack);
 return {demand,firstShort,stockout:firstShort===null?null:offset(day,firstShort),due,reorder:due===null?null:offset(day,due),urgent,orderNow,preArrivalGap,buy,packs,cost:x.price===null?null:buy*x.price,freeBuy,extraForFree:Math.max(0,freeBuy-buy),freeCost:x.price===null?null:freeBuy*x.price,horizon};
}
