// Estimate only: reference must match drink mix, staffing and equipment.
export function estimate({referenceCups, referenceMinutes, cups, queueMinutes, bufferPercent}) {
 const values=[referenceCups,referenceMinutes,cups,queueMinutes,bufferPercent];
 if(!values.every(Number.isFinite)||!Number.isInteger(referenceCups)||!Number.isInteger(cups)||referenceCups<1||cups<1||referenceMinutes<=0||queueMinutes<0||bufferPercent<0||bufferPercent>100) throw new RangeError("Invalid capacity inputs");
 const production=cups*referenceMinutes/referenceCups;
 return {rate:60*referenceCups/referenceMinutes,production,base:Math.ceil(queueMinutes+production),buffered:Math.ceil(queueMinutes+production*(1+bufferPercent/100))};
}
export function review({total,waiting,prep,production,qc}) {
 if(![total,waiting,prep,production,qc].every(Number.isFinite)||total<=0||[waiting,prep,production,qc].some(v=>v<0)||waiting+prep+production+qc>total) throw new RangeError("Invalid elapsed times");
 return {unclassified:total-waiting-prep-production-qc};
}
