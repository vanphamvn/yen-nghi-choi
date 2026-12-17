import {test} from "node:test";import assert from "node:assert/strict";import {forecast,offset} from "../sop/inventory/model.mjs";
const day="2026-12-17",base={stock:5,used:3,days:3,lead:2,cover:5,buffer:1,factor:1,pack:1,incoming:0,arrival:"",freeMin:10,price:220000};
test("days to shortage and order date",()=>{const r=forecast(base,day);assert.equal(r.stockout,"2026-12-22");assert.equal(r.reorder,"2026-12-19");assert.equal(r.buy,3);assert.equal(r.cost,660000);assert.equal(r.freeBuy,10);assert.equal(r.orderNow,false)});
test("arrival before stockout extends cover",()=>{const r=forecast({...base,incoming:10,arrival:"2026-12-19"},day);assert.equal(r.stockout,"2027-01-01");assert.equal(r.buy,0)});
test("late inbound does not hide stockout or pre-arrival gap",()=>{const r=forecast({...base,stock:1,incoming:10,arrival:"2026-12-21"},day);assert.equal(r.stockout,"2026-12-18");assert.equal(r.urgent,true);assert.equal(r.preArrivalGap,true);assert.equal(r.buy,3)});
test("zero demand and zero stock not interpreted as stockout",()=>{const r=forecast({...base,stock:0,used:0},day);assert.equal(r.stockout,null);assert.equal(r.buy,0)});
test("pack rounding and unknown price",()=>{const r=forecast({...base,pack:2,price:null},day);assert.equal(r.buy,4);assert.equal(r.cost,null)});
test("date and invalid inputs",()=>{assert.equal(offset("2026-12-31",1),"2027-01-01");assert.throws(()=>forecast({...base,days:0},day));assert.throws(()=>forecast({...base,incoming:3,arrival:"2026-12-16"},day));assert.throws(()=>forecast({...base,stock:-1},day))});
