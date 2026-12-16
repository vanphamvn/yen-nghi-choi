import test from 'node:test';
import assert from 'node:assert/strict';
import {estimate,review} from '../sop/cong-suat/capacity-math.mjs';
const base={referenceCups:15,referenceMinutes:50,cups:15,queueMinutes:0,bufferPercent:20};
test('same mix example, 18 cups/hour and 60 minutes',()=>{assert.deepEqual(estimate(base),{rate:18,production:50,base:50,buffered:60})});
test('queue counted once and round up',()=>{assert.equal(estimate({...base,cups:10,queueMinutes:5}).buffered,45);assert.equal(estimate({...base,queueMinutes:5,bufferPercent:0}).base,55)});
test('reject missing, zero, fractional cups, negative queue and invalid buffer',()=>{for(const x of [{referenceCups:0},{cups:1.5},{referenceMinutes:NaN},{queueMinutes:-1},{bufferPercent:101}])assert.throws(()=>estimate({...base,...x}),RangeError)});
test('review only non-overlapping stages',()=>{assert.equal(review({total:50,waiting:5,prep:10,production:25,qc:5}).unclassified,5);assert.throws(()=>review({total:50,waiting:10,prep:10,production:30,qc:5}),RangeError)});
