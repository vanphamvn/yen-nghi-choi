// Binary rounding noise (50*1.1 = 55.00000000000001) must not add a minute or reject an exact total.
const noise=x=>x*Number.EPSILON*8,roundUp=x=>Math.ceil(x-noise(x));
// Estimate only: reference must match drink mix, staffing and equipment.
export function estimate({referenceCups, referenceMinutes, cups, queueMinutes, bufferPercent}) {
 const values=[referenceCups,referenceMinutes,cups,queueMinutes,bufferPercent];
 if(!values.every(Number.isFinite)||!Number.isInteger(referenceCups)||!Number.isInteger(cups)||referenceCups<1||cups<1||referenceMinutes<=0||queueMinutes<0||bufferPercent<0||bufferPercent>100) throw new RangeError("Invalid capacity inputs");
 const production=cups*referenceMinutes/referenceCups;
 return {rate:60*referenceCups/referenceMinutes,production,base:roundUp(queueMinutes+production),buffered:roundUp(queueMinutes+production*(1+bufferPercent/100))};
}
export function review({total,waiting,prep,production,qc}) {
 if(![total,waiting,prep,production,qc].every(Number.isFinite)||total<=0||[waiting,prep,production,qc].some(v=>v<0)||waiting+prep+production+qc-total>noise(total)) throw new RangeError("Invalid elapsed times");
 const rest=total-(waiting+prep+production+qc);
 return {unclassified:rest<=noise(total)?0:rest};
}
