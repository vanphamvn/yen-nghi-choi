import {test} from "node:test";
import assert from "node:assert/strict";
import {analyze,recipeUsage,demandEstimate,latestCounts} from "../sop/inventory/cloud-model.mjs";
import {offset} from "../sop/inventory/model.mjs";
const day="2026-12-17",item={id:"i",lead:2,cover:5,buffer:1,pack:1,free_min:10,price:100},count={id:"1",item_id:"i",day,stock:5,used:1,incoming:0,arrival:null,factor:1,created_at:"2026-12-17T00:00:00Z"};
test("actual usage, stale or missing snapshots",()=>{assert.equal(analyze(item,[count],[],[],day).result.demand,1);assert.equal(analyze(item,[{...count,day:"2026-12-16"}],[],[],day).result,undefined);assert.equal(analyze(item,[{...count,used:null}],[],[],day).result,undefined)});
test("most recent snapshot wins",()=>assert.equal(latestCounts([count,{...count,id:"2",created_at:"2026-12-17T01:00:00Z",stock:3}])[0].stock,3));
test("recipe estimates use entered quantities only",()=>{const lines=[{item_id:"i",drink_id:"d",qty:.018}],sales=[{drink_id:"d",day:"2026-12-16",qty:100}];assert.ok(Math.abs(recipeUsage(lines,sales,"i")[0].used-1.8)<1e-9);assert.ok(Math.abs(analyze(item,[{...count,used:null}],lines,sales,day,"recipe").result.demand-1.8)<1e-9)});
test("missing days remain unknown, zero is valid, today and old dates ignored",()=>{assert.equal(demandEstimate([],day),null);assert.equal(demandEstimate([{day:"2026-12-16",used:2}],day).daily,2);assert.equal(demandEstimate([{day:"2026-12-16",used:0}],day).daily,0);assert.equal(demandEstimate([{day,used:4}],day),null);assert.equal(demandEstimate([{day:"2026-11-01",used:4}],day),null)});
test("bounded trend and weekday samples",()=>{const obs=Array.from({length:28},(_,i)=>({day:offset(day,-i-1),used:i<7?2:1}));const r=demandEstimate(obs,day);assert.equal(r.trend,1.5);assert.equal(r.samples,28);assert.equal(r.weekdaySamples,4)});

test("partial recipe sales day excluded; explicit zero counts",()=>{const lines=[{item_id:"i",drink_id:"a",qty:1},{item_id:"i",drink_id:"b",qty:2}],sales=[{drink_id:"a",day:"2026-12-16",qty:3}];assert.deepEqual(recipeUsage(lines,sales,"i"),[]);assert.deepEqual(recipeUsage(lines,[...sales,{drink_id:"b",day:"2026-12-16",qty:0}],"i"),[{day:"2026-12-16",used:3}])});
