const {chromium}=require('playwright');
const fs=require('fs'),cp=require('child_process'),path=require('path');
const base='http://localhost:3123',out=path.resolve('ui-evidence');fs.mkdirSync(out,{recursive:true});
const request=JSON.parse(fs.readFileSync('../control/.github/exam-preflight-request.json','utf8'));
const registry=JSON.parse(cp.execFileSync('node_modules/.bin/tsx',['-e',`import {getExamV2} from './lib/v2/registry'; console.log(JSON.stringify(${JSON.stringify(request.exams.map(e=>e.id))}.map(id=>getExamV2(id))))`],{encoding:'utf8'}));
const spec=JSON.parse(fs.readFileSync('tools/practice/fmgadmin/spec.json','utf8'));
const bank=JSON.parse(fs.readFileSync('data/v2/fmgadmin/questions.json','utf8'));
if(bank.length!==200||new Set(bank.map(q=>q.id)).size!==200)throw Error('Bank size or IDs');
for(const test of [1,2,0]){
 const items=bank.filter(q=>q.test===test),factor=test===0?3:1;
 if(items.length!==40*factor)throw Error('Test/drill size');
 for(const cat of spec.categories)if(items.filter(q=>q.domain===cat.key).length!==cat.perTest*factor)throw Error('Domain blueprint '+test+' '+cat.key);
 for(const [format,n]of Object.entries({single:36,matrix:4}))if(items.filter(q=>q.format===format).length!==n*factor)throw Error('Format blueprint');
}
fs.writeFileSync(path.join(out,'blueprint.json'),JSON.stringify({candidate:request.commit,tree:request.tree,result:'PASS',bank:200,tests:{1:40,2:40,0:120},categories:spec.categories},null,2));
const log=fs.openSync(path.join(out,'next-dev.log'),'w');
const startServer=()=>cp.spawn('node_modules/.bin/next',['dev','--port','3123'],{stdio:['ignore',log,log],env:{...process.env,NEXT_TELEMETRY_DISABLED:'1',NODE_OPTIONS:'--max-old-space-size=4096'}});
let server=startServer();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function ready(){for(let i=0;i<120;i++){try{const r=await fetch(base+'/robots.txt');if(r.status<500)return;}catch{} await sleep(1000);}throw Error('Server did not become ready');}
async function restart(){if(server.exitCode===null){const exited=new Promise(resolve=>server.once('exit',resolve));server.kill('SIGTERM');await exited;}server=startServer();await ready();}
(async()=>{let browser;try{
 await ready();
 browser=await chromium.launch();const report=[];
 for(const exam of registry){if(!exam)throw Error('Unknown exam');
  for(const theme of ['light','dark']){
   for(const device of ['desktop','mobile']){
    const ctx=await browser.newContext({viewport:device==='desktop'?{width:1215,height:790}:{width:384,height:640},deviceScaleFactor:device==='mobile'?2:1,colorScheme:theme});
    await ctx.addCookies([{name:'tt-cc',value:'US',url:base},{name:'tt-consent',value:'denied',url:base}]);
    await ctx.addInitScript(t=>localStorage.setItem('tigertest-theme',t),theme);
    const page=await ctx.newPage();
    for(const route of [`${exam.slug}/dashboard`,device==='desktop'?`${exam.slug}/test/1`:`${exam.slug}/practice/1`]){
     const response=await page.goto(base+route,{waitUntil:'load',timeout:180000});if(response.status()!==200)throw Error(route+' returned '+response.status());
     report.push({exam:exam.id,theme,device,route,status:response.status()});
    }
    if(device==='desktop'){
     await page.waitForSelector('text=/Start module|Question 1/',{timeout:180000});
     const start=page.getByRole('button',{name:/^Start module/}).first();
     if(await start.isVisible().catch(()=>false))await start.click();
     await page.waitForSelector('text=/Question 1/',{timeout:180000});
    }else{
     await page.waitForFunction(()=>document.querySelectorAll('[role=group]').length===4||Array.from(document.querySelectorAll('button')).some(b=>/^A\)/.test(b.textContent.trim())),{},{timeout:180000});
     const groups=await page.getByRole('group').count(),singles=await page.getByRole('button',{name:/^[A-D]\)/}).count();
     if(groups!==4&&singles!==4)throw Error('Expected a normal single-choice or matching drill item');
     report.push({exam:exam.id,theme,device,drillFormat:groups===4?'matrix':'single'});
    }
    await page.addStyleTag({content:'nextjs-portal{display:none!important}'});await sleep(1200);await page.evaluate(()=>document.activeElement?.blur());
    await page.screenshot({path:path.join(out,`${exam.id}-${device}${theme==='dark'?'-dark':''}.png`)});
    if(device==='mobile'){
     const r=await page.goto(base+exam.slug+'/test/1',{waitUntil:'load',timeout:180000});if(r.status()!==200)throw Error('Mobile test route');
     await page.waitForSelector('text=/Start module|Question 1/',{timeout:180000});
     const start=page.getByRole('button',{name:/^Start module/}).first();if(await start.isVisible().catch(()=>false))await start.click();
     let found=false;
     for(let n=0;n<40;n++){
      if(await page.getByRole('group').count()===4){found=true;break;}
      await page.getByRole('button',{name:/^Next question$/i}).click();await sleep(150);
     }
     if(!found)throw Error('No matrix reached through normal test navigation');
     const groups=page.getByRole('group');
     for(let row=0;row<4;row++){if(await groups.nth(row).getByRole('button').count()!==4)throw Error('Matrix choice count');await groups.nth(row).getByRole('button').first().click();}
     const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);if(overflow)throw Error('Matrix horizontal overflow');
     await page.addStyleTag({content:'nextjs-portal{display:none!important}'});
     await page.screenshot({path:path.join(out,`${exam.id}-matrix-mobile-bottom${theme==='dark'?'-dark':''}.png`)});
     await page.locator('.v2-scroll').evaluate(el=>{el.scrollTop=0;});await sleep(150);
     await page.screenshot({path:path.join(out,`${exam.id}-matrix-mobile${theme==='dark'?'-dark':''}.png`)});
     report.push({exam:exam.id,theme,device,route:exam.slug+'/test/1',status:200,matrixRows:4,matrixChoices:16,selection:'four rows selected through normal UI',horizontalOverflow:false});
    }
    await ctx.close();
   }
  }
  const ctx=await browser.newContext(),page=await ctx.newPage();
  for(const route of [exam.landingPath,`/og/${exam.id}`,'/tests','/sitemaps/exams']){if(route==='/tests'||route==='/sitemaps/exams'){await page.goto('about:blank');await restart();}const r=await page.goto(base+route,{waitUntil:'load',timeout:180000});if(r.status()!==200)throw Error(route+' returned '+r.status());const body=await r.text();if((route==='/tests'||route==='/sitemaps/exams')&&!body.includes(exam.landingPath))throw Error('New exam missing from '+route);report.push({exam:exam.id,route,status:r.status(),catalogPresence:route==='/tests'||route==='/sitemaps/exams'?true:undefined});}
  await ctx.close();
 }
 fs.writeFileSync(path.join(out,'routes.json'),JSON.stringify({candidate:request.commit,tree:request.tree,routes:report},null,2));
}finally{if(browser)await browser.close();server.kill('SIGTERM');}})().catch(e=>{console.error(e);process.exitCode=1;server.kill('SIGTERM');});
