const {chromium}=require('playwright');
const fs=require('fs'),cp=require('child_process'),path=require('path');
const base='http://localhost:3123',out=path.resolve('ui-evidence');fs.mkdirSync(out,{recursive:true});
const request=JSON.parse(fs.readFileSync('../control/.github/exam-preflight-request.json','utf8'));
const registry=JSON.parse(cp.execFileSync('node_modules/.bin/tsx',['-e',`import {getExamById} from './lib/exams'; console.log(JSON.stringify(${JSON.stringify(request.exams.map(e=>e.id))}.map(id=>getExamById(id))))`],{encoding:'utf8'}));
const log=fs.openSync(path.join(out,'next-dev.log'),'w');
const startServer=()=>cp.spawn('node_modules/.bin/next',['dev','--port','3123'],{detached:true,stdio:['ignore',log,log],env:{...process.env,NEXT_TELEMETRY_DISABLED:'1',NODE_OPTIONS:'--max-old-space-size=4096'}});
let server=startServer();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function ready(){for(let i=0;i<120;i++){try{const r=await fetch(base+'/robots.txt',{signal:AbortSignal.timeout(15000)});if(r.status<500)return;}catch{} await sleep(1000);}throw Error('Server did not become ready');}
async function stopServer(){
 const previous=server;if(!previous)return;
 if(previous.exitCode===null&&previous.signalCode===null){
  const exited=new Promise(resolve=>previous.once('exit',resolve));
  try{process.kill(-previous.pid,'SIGTERM')}catch(e){if(e.code!=='ESRCH')throw e;}
  const stopped=await Promise.race([exited.then(()=>true),sleep(10000).then(()=>false)]);
  if(!stopped){try{process.kill(-previous.pid,'SIGKILL')}catch(e){if(e.code!=='ESRCH')throw e;}await Promise.race([exited,sleep(3000)]);}
 }
}
async function restart(){console.log(new Date().toISOString(),'Restarting hosted development server');await stopServer();server=startServer();await ready();}
(async()=>{let browser;try{
 await ready();
 // Compile the initial route fully before Chromium requests its hydration bundle.
 for(const exam of registry){await (await fetch(base+exam.slug+'/dashboard')).text();}
 await sleep(10000);
 const warm=await fetch(base+'/_next/static/chunks/app/layout.js');const warmText=await warm.text();
 fs.writeFileSync(path.join(out,'bundle-warmup.json'),JSON.stringify({status:warm.status,headers:Object.fromEntries(warm.headers),bytes:Buffer.byteLength(warmText),diskBytes:fs.statSync('.next/static/chunks/app/layout.js').size}));
 try{new (require('vm').Script)(warmText);}catch(e){fs.writeFileSync(path.join(out,'warmup-bad-script.js'),warmText);throw e;}
 browser=await chromium.launch();const report=[];
 for(const exam of registry){if(!exam)throw Error('Unknown exam');
  for(const theme of ['light','dark']){
   for(const device of ['desktop','mobile']){
    await restart();
    await (await fetch(base+exam.slug+'/dashboard')).text();
    await sleep(3000);
    const ctx=await browser.newContext({viewport:device==='desktop'?{width:1215,height:790}:{width:384,height:640},deviceScaleFactor:device==='mobile'?2:1,colorScheme:theme});
    await ctx.addCookies([{name:'tt-cc',value:'US',url:base},{name:'tt-consent',value:'denied',url:base}]);
    await ctx.addInitScript(t=>localStorage.setItem('tigertest-theme',t),theme);
    const page=await ctx.newPage();const scriptReads=new Set();const finishScriptReads=()=>Promise.allSettled([...scriptReads]);page.on('console',m=>{if(m.type()==='error')fs.appendFileSync(path.join(out,'console-errors.log'),m.text()+' '+JSON.stringify(m.location())+'\n')});page.on('response',r=>{const read=(async()=>{if(r.url().includes('/_next/static/')&&new URL(r.url()).pathname.endsWith('.js')){try{const js=await r.text();new (require('vm').Script)(js);}catch(e){fs.appendFileSync(path.join(out,'script-errors.log'),r.url()+' '+String(e)+'\n');try{fs.writeFileSync(path.join(out,'bad-script-'+Date.now()+'.js'),await r.text())}catch{}}}})();scriptReads.add(read);read.finally(()=>scriptReads.delete(read));});page.on('pageerror',e=>fs.appendFileSync(path.join(out,'browser-errors.log'),page.url()+' '+(e.stack||String(e))+'\n'));
    for(const route of [exam.landingPath,`${exam.slug}/dashboard`,device==='desktop'?`${exam.slug}/test/1`:`${exam.slug}/practice/1`]){
     console.log(new Date().toISOString(),theme,device,route);
     await finishScriptReads();
     const response=await page.goto(base+route,{waitUntil:'load',timeout:180000});if(response.status()!==200)throw Error(route+' returned '+response.status());
     try{await page.waitForFunction(()=>['en','en-US'].includes(document.documentElement.lang),{},{timeout:60000});}catch(e){fs.writeFileSync(path.join(out,'failure.html'),await page.content());await page.screenshot({path:path.join(out,'failure.png')});throw e;} const language=await page.locator('html').getAttribute('lang'); if(!['en','en-US'].includes(language))throw Error('Expected English page '+route+': '+language); report.push({exam:exam.id,theme,device,route,status:response.status(),language});
     await page.addStyleTag({content:'nextjs-portal{display:none!important}'});
     if(route===exam.landingPath){await page.locator('h1').waitFor();await page.screenshot({path:path.join(out,`${exam.id}-landing-${device}-${theme}.png`)});}
     if(route.endsWith('/dashboard')){
      await page.getByText('0/8',{exact:true}).waitFor({timeout:60000});
      await page.screenshot({path:path.join(out,`${exam.id}-dashboard-${device}-${theme}.png`)});
      report[report.length-1].freshProgress='0/8';
      const stepCounts={training:await page.locator('[id^="training-"]').count(),tests:await page.locator('[id^="test-"]').count()};
      if(stepCounts.training!==4||stepCounts.tests!==4)throw Error('Expected four training steps and four tests: '+JSON.stringify(stepCounts));
      report[report.length-1].stepCounts=stepCounts;
     }
    }
    await page.waitForSelector('text=A)',{timeout:180000});await page.addStyleTag({content:'nextjs-portal{display:none!important}'});await sleep(1200);await page.evaluate(()=>document.activeElement?.blur());
    if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Horizontal overflow on question route');
    await page.screenshot({path:path.join(out,`${exam.id}-${device}${theme==='dark'?'-dark':''}.png`)});
    if(device==='desktop'){
     await page.getByRole('button').filter({hasText:/^A\)/}).first().click();
     await page.getByText(`Question 2 of ${exam.questionsPerTest}`,{exact:true}).waitFor({timeout:60000});
     report[report.length-1].answerAdvancedToQuestion=2;
    }
    await finishScriptReads();await ctx.close();
   }
  }
  for(const route of [exam.landingPath,exam.slug,`${exam.slug}/stats`,`${exam.slug}/drill`,`${exam.slug}/test/1/results`,`/og/${exam.id}`,'/','/tests','/sitemaps/exams']){
   console.log(new Date().toISOString(),'HTTP route',route);
   await restart();
   const r=await fetch(base+route,{signal:AbortSignal.timeout(180000)});await r.arrayBuffer();if(r.status!==200)throw Error(route+' returned '+r.status);report.push({exam:exam.id,route,status:r.status});
  }
 }
 // Exercise a real zero-score attempt through all50 answer buttons, then reload progress.
 for(const exam of registry){
  await restart();
  const ctx=await browser.newContext({viewport:{width:1215,height:790}});
  await ctx.addCookies([{name:'tt-cc',value:'US',url:base},{name:'tt-consent',value:'denied',url:base}]);
  const page=await ctx.newPage();const bank=JSON.parse(fs.readFileSync(`data/${exam.id}-questions.json`,'utf8'));
  const rawErrors=[];page.on('pageerror',e=>rawErrors.push(e.stack||String(e)));
  await page.goto(base+exam.slug+'/test/1',{waitUntil:'load',timeout:180000});
  const answered=[];
  for(let n=1;n<=exam.questionsPerTest;n++){
   await page.getByText(`Question ${n} of ${exam.questionsPerTest}`,{exact:true}).waitFor({timeout:60000});
   const stem=await page.getByRole('heading',{level:2}).first().innerText();const q=bank.find(q=>q.question===stem);
   if(!q)throw Error('Unrecognized rendered stem '+stem);
   const wrong='ABCD'.split('').find(l=>l!==q.correctAnswer);const option=q['option'+wrong];
   const choices=page.getByRole('group').getByRole('button');
   const labels=await choices.allTextContents();const index=labels.findIndex(t=>t.replace(/^[A-D]\)\s*/,'').trim()===option);
   if(index<0)throw Error('Wrong-option text absent '+q.questionId+' '+JSON.stringify(labels));
   await choices.nth(index).click();answered.push(q.questionId);
  }
  await page.waitForURL('**/test/1/results',{timeout:180000});
  if(exam.passPct===null)await page.getByText('Raw practice score only. The exam owner does not publish a numeric passing threshold.',{exact:true}).waitFor({timeout:60000});
  if(exam.passPct!==null)await page.getByText('0/50 correct',{exact:true}).first().waitFor({timeout:60000});
  const resultText=await page.locator('body').innerText();
  if(!/0\s*(?:out of|\/|of)\s*50/.test(resultText))throw Error('Expected raw zero of50 '+resultText);
  if(exam.passPct===null&&/\b(?:PASSED|FAILED|Ready for the exam)\b/.test(resultText))throw Error('Raw result contains pass or fail verdict');
  fs.writeFileSync(path.join(out,'raw-result-dom.html'),await page.content());
  fs.writeFileSync(path.join(out,'raw-result-before-image.json'),JSON.stringify({candidate:request.commit,resultText,errors:rawErrors},null,2));
  // A zero score on a graded exam uses the baseline coach card; raw-score exams use the achievement card.
  const resultImageSelector=exam.passPct===null?'[data-achievement] img':'img[alt="Tiger coach"]';
  if(exam.passPct!==null&&await page.locator('[data-achievement]').count())throw Error('Zero-score graded attempt incorrectly celebrated');
  await page.waitForFunction(selector=>{const image=document.querySelector(selector);return image&&image.complete&&image.naturalWidth>0},resultImageSelector,{timeout:60000});
  await page.addStyleTag({content:'nextjs-portal{display:none!important}'});await page.screenshot({path:path.join(out,'raw-zero-results.png')});
  await page.goto(base+exam.slug+'/dashboard',{waitUntil:'load',timeout:180000});
  const zeroProgress=exam.passPct===null?'1/8':'0/8';
  await page.getByText(zeroProgress,{exact:true}).waitFor({timeout:60000});
  await page.reload({waitUntil:'load'});await page.getByText(zeroProgress,{exact:true}).waitFor({timeout:60000});
  await page.locator('#test-1').getByText(exam.passPct===null?'Completed':'Retake it',{exact:true}).waitFor();
  const zeroAttempt=await page.evaluate(id=>JSON.parse(localStorage.getItem('driving-test-storage')).state.testAttempts.find(a=>a.testNumber===id),exam.idBase+1);
  if(!zeroAttempt||zeroAttempt.attemptCount!==1||zeroAttempt.firstScore!==0||zeroAttempt.bestScore!==0)throw Error('Zero-score attempt not persisted '+JSON.stringify(zeroAttempt));
  await page.addStyleTag({content:'nextjs-portal{display:none!important}'});await page.screenshot({path:path.join(out,'raw-zero-dashboard-reloaded.png')});
  let passingAttempt=null;const passedAnswers=[];
  if(exam.passPct!==null){
   await page.goto(base+exam.slug+'/test/1',{waitUntil:'load',timeout:180000});
   for(let n=1;n<=exam.questionsPerTest;n++){
    await page.getByText(`Question ${n} of ${exam.questionsPerTest}`,{exact:true}).waitFor({timeout:60000});
    const stem=await page.getByRole('heading',{level:2}).first().innerText();const q=bank.find(q=>q.question===stem);
    if(!q)throw Error('Unrecognized retake stem '+stem);
    const option=q['option'+q.correctAnswer];const choices=page.getByRole('group').getByRole('button');const labels=await choices.allTextContents();
    const index=labels.findIndex(t=>t.replace(/^[A-D]\)\s*/,'').trim()===option);if(index<0)throw Error('Correct-option text absent '+q.questionId);
    await choices.nth(index).click();passedAnswers.push(q.questionId);
   }
   await page.waitForURL('**/test/1/results',{timeout:180000});
   await page.locator('[data-achievement]').waitFor({timeout:60000});
   await page.getByText('Perfect score. You answered every question correctly.',{exact:true}).waitFor({timeout:60000});
   const passedText=await page.locator('body').innerText();if(!/50\s*(?:out of|\/|of)\s*50/.test(passedText))throw Error('Expected50of50 on retake');
   await page.waitForFunction(()=>{const i=document.querySelector('[data-achievement] img');return i&&i.complete&&i.naturalWidth>0},null,{timeout:60000});
   await page.addStyleTag({content:'nextjs-portal{display:none!important}'});await page.screenshot({path:path.join(out,'passing-results.png')});
   await page.goto(base+exam.slug+'/dashboard',{waitUntil:'load',timeout:180000});await page.getByText('1/8',{exact:true}).waitFor({timeout:60000});
   await page.reload({waitUntil:'load'});await page.getByText('1/8',{exact:true}).waitFor({timeout:60000});
   await page.locator('#test-1').getByText('Mastered!',{exact:true}).waitFor();
   passingAttempt=await page.evaluate(id=>JSON.parse(localStorage.getItem('driving-test-storage')).state.testAttempts.find(a=>a.testNumber===id),exam.idBase+1);
   if(!passingAttempt||passingAttempt.attemptCount!==2||passingAttempt.firstScore!==0||passingAttempt.bestScore!==50)throw Error('Retake history not persisted '+JSON.stringify(passingAttempt));
   await page.addStyleTag({content:'nextjs-portal{display:none!important}'});await page.screenshot({path:path.join(out,'passing-dashboard-reloaded.png')});
  }
  const share=await fetch(base+`/api/og/score-card?score=0&total=50&state=${exam.stateCode}&testId=${exam.idBase+1}`);const image=Buffer.from(await share.arrayBuffer());
  if(share.status!==200||image.subarray(1,4).toString()!=='PNG')throw Error('Raw share card did not render');
  fs.writeFileSync(path.join(out,'raw-zero-share-card.png'),image);
  fs.writeFileSync(path.join(out,'raw-score-flow.json'),JSON.stringify({candidate:request.commit,answered,score:0,total:50,zeroProgressAfterReload:zeroProgress,zeroAttempt,passedAnswers,passingAttempt,finalProgressAfterReload:'1/8',resultText,errors:rawErrors},null,2));
  await ctx.close();
 }
 // Confirm the committed landing assets resolve as real PNG files.
 if(!request.captureOnly)for(const exam of registry){for(const suffix of ['desktop','desktop-dark','mobile','mobile-dark']){
  const route=`/landing/${exam.id}-${suffix}.png`;const r=await fetch(base+route);const bytes=Buffer.from(await r.arrayBuffer());if(r.status!==200||bytes.subarray(1,4).toString()!=='PNG')throw Error('Missing screenshot '+route);report.push({exam:exam.id,route,status:r.status,bytes:bytes.length});
 }}
 // Compare the same cold landing -> dashboard flow on an unchanged existing exam.
 const baselineExam=JSON.parse(cp.execFileSync('node_modules/.bin/tsx',['-e',"import {getExamById} from './lib/exams'; console.log(JSON.stringify(getExamById('txlifeonly')))"],{encoding:'utf8'}));
 const baselineReports=[];
 for(const theme of ['light','dark']){
  await restart();await (await fetch(base+baselineExam.slug+'/dashboard')).text();await sleep(3000);
  const baselineCtx=await browser.newContext({viewport:{width:1215,height:790},colorScheme:theme});
  await baselineCtx.addCookies([{name:'tt-cc',value:'US',url:base},{name:'tt-consent',value:'denied',url:base}]);
  await baselineCtx.addInitScript(t=>localStorage.setItem('tigertest-theme',t),theme);
  const baseline=await baselineCtx.newPage();const baselineErrors=[];const baselineConsole=[];
  baseline.on('console',m=>{if(m.type()==='error')baselineConsole.push({text:m.text(),location:m.location()});});
  baseline.on('pageerror',e=>baselineErrors.push({route:baseline.url(),error:e.stack||String(e)}));
  for(const route of [baselineExam.landingPath,baselineExam.slug+'/dashboard',baselineExam.slug+'/test/1']){
   const r=await baseline.goto(base+route,{waitUntil:'load',timeout:180000});await sleep(5000);
   if(r.status()!==200)throw Error('Baseline route failed '+route);
   if(route.endsWith('/test/1'))await baseline.waitForSelector('text=A)',{timeout:180000});
   await baseline.addStyleTag({content:'nextjs-portal{display:none!important}'});
   const view=route===baselineExam.landingPath?'landing':route.endsWith('/dashboard')?'dashboard':'question';
   await baseline.screenshot({path:path.join(out,`baseline-${view}-${theme}.png`)});
   baselineReports.push({route,theme,status:r.status()});
  }
  baselineReports.push({theme,errors:baselineErrors,console:baselineConsole});await baselineCtx.close();
 }
 fs.writeFileSync(path.join(out,'baseline-root-diagnostics.json'),JSON.stringify(baselineReports,null,2));
 fs.writeFileSync(path.join(out,'routes.json'),JSON.stringify({candidate:request.commit,tree:request.tree,captureOnly:!!request.captureOnly,routes:report},null,2));
}finally{if(browser)await browser.close();await stopServer();}})().catch(e=>{console.error(e);process.exitCode=1;});
