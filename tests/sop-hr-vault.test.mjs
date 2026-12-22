import test from 'node:test';import assert from 'node:assert/strict';import {webcrypto} from 'node:crypto';import {total,allowedChecks,validRecord,blankRecord} from '../admin/hr/model.mjs';import {derive,newSalt,seal,openVault,parseEnvelope} from '../admin/hr/vault.mjs';if(!globalThis.crypto)Object.defineProperty(globalThis,'crypto',{value:webcrypto});test('score and age checks',()=>{assert.equal(total([5,5,5,5,5,5,5]),100);assert.equal(total([3,3,3,3,3,3,3]),60);assert.equal(total([null,3,3,3,3,3,3]),null);assert.equal(allowedChecks('minor').length,12);assert.equal(allowedChecks('adult').length,11);});test('complete record requires age, score and checks',()=>{const r=blankRecord('PV-ABCDEF0123456789',new Date().toISOString());assert.ok(validRecord(r));r.state='complete';assert.equal(validRecord(r),false);r.age='adult';r.scores=Array(7).fill(5);r.checks=allowedChecks('adult');assert.ok(validRecord(r));r.age='minor';assert.equal(validRecord(r),false);});test('encrypted roundtrip, distinct IV and wrong password',async()=>{const pass='synthetic-passphrase-only',salt=newSalt(),key=await derive(pass,salt),value={schema:1,records:[{evidence:'SYNTHETIC_ONLY'}]},a=await seal(key,salt,value),b=await seal(key,salt,value);assert.notEqual(parseEnvelope(a).iv,parseEnvelope(b).iv);assert.ok(!a.includes('SYNTHETIC_ONLY'));assert.deepEqual((await openVault(a,pass)).value,value);await assert.rejects(openVault(a,'incorrect-password'));const e=parseEnvelope(a),ct=Uint8Array.from(atob(e.ct),c=>c.charCodeAt(0));ct[0]^=1;e.ct=btoa(String.fromCharCode(...ct));await assert.rejects(openVault(JSON.stringify(e),pass));});
import {interviewQuestions,validAnswers,questionProgress,retainCommonAnswers,completionGaps} from '../admin/hr/model.mjs';
test('question extension is age scoped and compatible with legacy records',()=>{const r=blankRecord('PV-ABCDEF0123456789',new Date().toISOString());assert.ok(validRecord(r));r.age='minor';r.answers={'q-0':{status:'asked',note:'SYNTHETIC'},'minor-0':{status:'skipped',note:'not applicable'}};assert.ok(validRecord(r));assert.deepEqual(questionProgress(r),{total:14,done:2});assert.equal(interviewQuestions('adult').length,14);assert.equal(validAnswers({'minor-0':{status:'asked',note:''}},'adult'),false);assert.equal(validAnswers({'q-0':{status:'skipped',note:''}},'adult'),false);assert.equal(validAnswers({'q-0':{status:'asked',note:'x'.repeat(201)}},'adult'),false);r.age='adult';r.answers=retainCommonAnswers(r.answers);assert.ok(validRecord(r));assert.deepEqual(questionProgress(r),{total:14,done:1});});

test('backup envelope rejects malformed and oversized synthetic inputs',()=>{
  const valid={v:1,salt:btoa('s'.repeat(16)),iv:btoa('i'.repeat(12)),ct:btoa('c'.repeat(16))};
  assert.deepEqual(parseEnvelope(JSON.stringify(valid)),valid);
  for(const patch of [{v:2},{salt:btoa('s'.repeat(15))},{iv:btoa('i'.repeat(13))},{ct:btoa('c'.repeat(15))},{salt:'!'},{ct:null}]){
    assert.throws(()=>parseEnvelope(JSON.stringify({...valid,...patch})));
  }
  for(const raw of [null,'{','null',' '.repeat(4000001)])assert.throws(()=>parseEnvelope(raw));
});
test('passphrase length rejects out-of-range synthetic inputs',async()=>{
  const salt=newSalt();
  for(const pass of [null,'x'.repeat(11),'x'.repeat(257)])await assert.rejects(derive(pass,salt),/12–256/);
  for(const pass of ['x'.repeat(12),'x'.repeat(256)])assert.equal((await derive(pass,salt)).extractable,false);
});

test('completion gaps name exactly what blocks a synthetic record',()=>{
  const r=blankRecord('PV-ABCDEF0123456789',new Date().toISOString());
  assert.deepEqual(completionGaps(r),{age:true,scores:[0,1,2,3,4,5,6],checks:[]});
  r.age='minor';r.scores=[5,5,null,5,5,null,5];r.checks=allowedChecks('minor').filter(x=>x!=='minor-2');
  assert.deepEqual(completionGaps(r),{age:false,scores:[2,5],checks:['minor-2']});
  r.scores=Array(7).fill(3);r.checks=allowedChecks('minor');
  assert.deepEqual(completionGaps(r),{age:false,scores:[],checks:[]});
  r.state='complete';assert.ok(validRecord(r));
});
