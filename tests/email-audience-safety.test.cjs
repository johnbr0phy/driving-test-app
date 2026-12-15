require('tsx/cjs');
const assert=require('node:assert/strict');
const {test}=require('node:test');
const Module=require('node:module');
const original=Module._load;
let docs=[],getEligibleUsers,query,selected,downloads;
try {
 Module._load=function(request,parent,main){
  if(request==='@/lib/firebase-admin') return {getAdminDb:()=>({collection:()=>({where(...args){query=args;return this;},select(...fields){selected=fields;return this;},get:async()=>({docs})}),getAll:async(...refs)=>{downloads+=refs.length;return refs.map(r=>r.snap);}})};
  return original.call(this,request,parent,main);
 };
 ({getEligibleUsers}=require('../lib/cron-email.ts'));
} finally{Module._load=original;}
const now=Date.now(),day=86400000;
const auth=new Map([['u',{email:'u@example.com',creationTime:new Date(now-90*day)}]]);
const row=data=>{const d={id:'u',exists:true,data:()=>data};d.ref={snap:d};return d;};
test('candidate prefilter does not apply signup DMV expiry to later CCMA activity',async()=>{
 docs=[row({emailConsent:true,firstSignupExamId:'dmv',lastUpdated:new Date(now-4*day).toISOString(),completedTests:[{state:'CCMA',completedAt:new Date(now-4*day).toISOString()}]})];
 const users=await getEligibleUsers(auth);
 assert.equal(users.length,1);
 const {withStudyContext}=require('../lib/email-lifecycle.ts');
 assert.equal(withStudyContext(users[0]).voice.inactiveDays,14);
});
test('missing consent remains blocked even with legacy query flag and broad stale records are skipped',async()=>{
 query=undefined;
 docs=[row({lastUpdated:new Date().toISOString()})];
 assert.equal((await getEligibleUsers(auth,true)).length,0);
 assert.deepEqual(query,['emailConsent','==',true]);
 docs=[row({emailConsent:true,lastUpdated:new Date(now-15*day).toISOString()})];
 assert.equal((await getEligibleUsers(auth)).length,0);
});
test('prefilter skips accounts before their full record is fetched',async()=>{
 docs=[row({emailConsent:true,lastUpdated:new Date().toISOString(),emailsSent:['x']})];
 const {notSentAndNotRecent}=require('../lib/cron-email.ts');
 assert.equal((await getEligibleUsers(auth,false,false,notSentAndNotRecent('x'))).length,0);
 assert.equal((await getEligibleUsers(auth,false,false,notSentAndNotRecent('y'))).length,1);
});
test('choose decides from the small fields whose full record is fetched',async()=>{
 docs=[row({emailConsent:true,lastUpdated:new Date().toISOString(),region:'US',firstSignupExamId:'ccma'})];
 let seen;
 assert.equal((await getEligibleUsers(auth,false,true,undefined,all=>{seen=all;return [];})).length,0);
 assert.equal(seen.length,1);
 assert.equal(seen[0].region,'US');
 assert.equal(seen[0].examId,'ccma');
 const users=await getEligibleUsers(auth,false,true,undefined,all=>all.slice(0,1));
 assert.equal(users.length,1);
 assert.equal(users[0].examId,seen[0].examId);
 // Opted-out people never reach choose.
 docs=[row({emailConsent:true,unsubscribed:true,lastUpdated:new Date().toISOString()})];
 await getEligibleUsers(auth,false,true,undefined,all=>{seen=all;return all;});
 assert.equal(seen.length,0);
});

test('only the requesting campaign reads its event fields and downloads matching accounts', async () => {
  const data = { emailConsent: true, lastUpdated: new Date().toISOString() };
  const filter = { fields: ['paywallHits'], matches: (_, d) => !!d.paywallHits };
  downloads = 0;
  docs = [row(data)];
  await getEligibleUsers(auth, false, false, filter);
  assert.ok(selected.includes('paywallHits'));
  assert.ok(!selected.includes('completedTests'));
  assert.equal(downloads, 0);
  docs = [row({ ...data, paywallHits: { stats: { lastAt: data.lastUpdated } } })];
  await getEligibleUsers(auth, false, false, filter);
  assert.equal(downloads, 1);
  await getEligibleUsers(auth);
  assert.ok(!selected.includes('paywallHits'));
});
