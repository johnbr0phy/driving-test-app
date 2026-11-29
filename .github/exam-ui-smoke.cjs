const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('fs'), cp = require('child_process'), path = require('path');
const base = 'http://localhost:3123', out = path.resolve('ui-evidence');
fs.mkdirSync(out, { recursive: true });
const request = JSON.parse(fs.readFileSync('../control/.github/exam-preflight-request.json', 'utf8'));
if (request.exams.length !== 1 || request.exams[0].id !== 'toeicread') throw Error('Wrong candidate');
const report = [], errors = [];
// Navigation and reloads replace page styles. Hide the development badge at capture time.
const screenshotStyle = 'nextjs-portal { display: none !important; }';
const log = fs.openSync(path.join(out, 'next-dev.log'), 'w');
let server, browser, activePage;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function stop() {
 if (!server) return;
 const child = server; server = null;
 if (child.exitCode === null && child.signalCode === null) {
  const exited = new Promise(r => child.once('exit', r));
  try { process.kill(-child.pid, 'SIGTERM'); } catch (e) { if (e.code !== 'ESRCH') throw e; }
  await Promise.race([exited, sleep(8000)]);
  if (child.exitCode === null && child.signalCode === null) try { process.kill(-child.pid, 'SIGKILL'); } catch {}
 }
}
async function start() {
 await stop();
 server = cp.spawn('node_modules/.bin/next', ['dev', '--port', '3123'], { detached: true, stdio: ['ignore', log, log], env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1', NODE_OPTIONS: '--max-old-space-size=4096' } });
 for (let i = 0; i < 120; i++) { try { const r = await fetch(base + '/robots.txt'); if (r.status < 500) return; } catch {} await sleep(1000); }
 throw Error('Server not ready');
}
async function screenshot(page, options) {
 await page.waitForFunction(() => [...document.images].filter(img => {
  const r = img.getBoundingClientRect(); return r.width && r.height && r.bottom > 0 && r.top < innerHeight;
 }).every(img => img.complete && img.naturalWidth > 0), {}, { timeout: 60000 });
 return page.screenshot(options);
}
async function navigate(page, route, meta) {
 activePage = page;
 console.log("Opening", JSON.stringify({ ...meta, route }));
 const r = await page.goto(base + route, { waitUntil: 'load', timeout: 180000 });
 if (r.status() !== 200) throw Error(route + ': ' + r.status());
 await page.waitForFunction(() => ['en', 'en-US'].includes(document.documentElement.lang), {}, { timeout: 60000 });
 await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' });
 report.push({ ...meta, route, status: r.status() });
 return report[report.length - 1];
}
const form = JSON.parse(fs.readFileSync('data/v2/toeicread/questions.json', 'utf8')).questions.filter(q => q.test === 1);
const expectedIds = form.map(q => q.id);
assert.equal(form.length, 100);
const testRoute = '/toeic-reading/test/1';
const dashboard = '/toeic-reading/dashboard';

function palette(page, n, total) {
 return page.getByRole('button', { name: new RegExp(`^Questions: ${n} / ${total},`) });
}
async function jump(page, n, total) {
 await page.getByRole('button', { name: /^Questions: / }).click();
 await page.getByRole('button', { name: new RegExp(`^Question ${n},`) }).click();
 await palette(page, n, total).waitFor();
}
async function savedSession(page) {
 return page.evaluate(() => JSON.parse(localStorage.getItem('tigertest-v2'))?.state.sessions['toeicread:1']);
}
async function correctAnswer(page, index) {
 const q = form[index];
 await page.getByRole('group').getByText(q.options[q.correct[0]], { exact: true }).click();
}
async function submitFromLast(page, label) {
 await page.getByRole('button', { name: 'Review', exact: true }).click();
 await page.getByRole('button', { name: label, exact: true }).click();
 await page.getByRole('alertdialog').getByRole('button', { name: 'Submit', exact: true }).click();
}
async function assertWaitingForSecondBlock(page) {
 const session = await savedSession(page);
 assert.equal(session.length, 'blocks');
 assert.equal(session.stage, 1);
 assert.equal(session.phase, 'intro');
 assert.ok(session.stages[0].submittedAt);
 assert.equal(session.stages[0].runningSince, undefined);
 assert.equal(Object.keys(session.stages[0].answers).length, 2);
 assert.equal(session.stages[1].remaining, 1125);
 assert.equal(session.stages[1].runningSince, undefined);
}
async function capturePassage(page, index, meta) {
 const n = index + 1;
 const localNumber = index % 25 + 1;
 await jump(page, localNumber, 25);
 const st = await savedSession(page);
 assert.equal(st.stages[st.stage].questionIds[localNumber - 1], form[index].id);
 await page.getByRole('button', { name: 'Hide passage', exact: true }).waitFor();
 assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
 if (n === 31) {
  assert.equal(await page.locator('.v2-rich u').count(), 0, 'Completion blanks must not become underline markup');
  const text = (await page.locator('.v2-rich').allTextContents()).join(' ');
  assert.equal((text.match(/_{3,}/g) || []).length, 4, 'All four authored completion blanks must stay visible');
  report[report.length - 1].completionBlanks = 4;
 }
 await page.evaluate(() => document.activeElement?.blur());
 await screenshot(page, { style: screenshotStyle, path: path.join(out, `toeicread-q${n}-${meta.device}-${meta.theme}.png`) });
 if (n === 47) {
  if (meta.device === 'mobile') await page.getByRole('button', { name: 'Hide passage', exact: true }).click();
  await screenshot(page, { style: screenshotStyle, path: path.join(out, `toeicread-${meta.device}${meta.theme === 'dark' ? '-dark' : ''}.png`) });
  if (meta.device === 'mobile') await page.getByRole('button', { name: 'Show passage', exact: true }).click();
 }
}
async function splitTest(page, meta) {
 const test = await navigate(page, testRoute, meta);
 const mode = page.getByRole('radio', { name: '25-question blocks', exact: true });
 await mode.waitFor();
 assert.equal(await mode.isChecked(), true);
 await page.getByRole('radio', { name: 'Full test (100 questions)', exact: true }).waitFor();
 const blocks = [];
 for (let b = 0; b < 4; b++) {
  const start = page.getByRole('button', { name: `Start block ${b + 1}`, exact: true });
  await start.waitFor();
  await page.getByText('18:45', { exact: true }).waitFor();
  const session = await savedSession(page);
  assert.deepEqual(session.stages[b].questionIds, expectedIds.slice(b * 25, (b + 1) * 25));
  assert.equal(session.stages[b].runningSince, undefined);
  await start.click();
  await palette(page, 1, 25).waitFor();
  await correctAnswer(page, 25 * b);
  if (b === 0) {
   await page.getByRole('button', { name: 'Next question', exact: true }).click();
   await page.getByRole('button', { name: /^Questions: 2 \/ 25, 1 answered/ }).waitFor();
   test.answerAndNext = true;
   await page.reload({ waitUntil: 'load' });
   const resume = page.getByRole('button', { name: 'Resume block 1', exact: true });
   await resume.waitFor();
   const parked = (await savedSession(page)).stages[0];
   assert.equal(parked.current, 1);
   assert.equal(parked.runningSince, undefined);
   assert.ok(parked.remaining > 0 && parked.remaining <= 1125);
   assert.equal(Object.keys(parked.answers).length, 1);
   await resume.click();
   await page.getByRole('button', { name: /^Questions: 2 \/ 25, 1 answered/ }).waitFor();
   test.midBlockReload = true;
  }
  if (b === 1) {
   await capturePassage(page, 30, meta);
   await capturePassage(page, 46, meta);
  }
  if (b === 3) await capturePassage(page, 75, meta);
  await jump(page, 25, 25);
  if (b === 0) await correctAnswer(page, 24);
  await submitFromLast(page, 'Submit block');
  const correct = b === 0 ? 2 : 1;
  if (b < 3) {
   await page.getByText(`Block ${b + 1} complete`, { exact: true }).waitFor();
   await page.getByText(`${correct} / 25 correct`, { exact: true }).first().waitFor();
  }
  console.log("Submitted block", JSON.stringify({ ...meta, block: b + 1, correct, total: 25 }));
  blocks.push({ number: b + 1, count: 25, seconds: 1125, correct, first: expectedIds[b * 25], last: expectedIds[b * 25 + 24] });
  if (b === 0) {
   await page.getByRole('button', { name: 'Save and exit', exact: true }).click();
   await page.waitForURL('**' + dashboard);
   const row = page.locator('[id="progress-test:1"]');
   await row.getByText('Resume block 2 of 4', { exact: true }).waitFor();
   await assertWaitingForSecondBlock(page);
   await page.reload({ waitUntil: 'load' });
   await row.getByText('Resume block 2 of 4', { exact: true }).waitFor();
   await row.getByRole('link').click();
   await page.waitForURL('**' + testRoute);
   await page.getByRole('button', { name: 'Start block 2', exact: true }).waitFor();
   await page.getByText('2 / 25 correct', { exact: true }).first().waitFor();
   await assertWaitingForSecondBlock(page);
   test.savedAndResumed = true;
  }
 }
 await page.waitForURL('**' + testRoute + '/results');
 await page.getByText(/Practice percent correct.*goal/).first().waitFor();
 const raw = page.getByText('5 / 100 correct', { exact: true });
 await raw.waitFor();
 for (const block of blocks) {
  await page.getByText(`Block ${block.number}: ${block.correct} / 25 correct`, { exact: true }).waitFor();
 }
 Object.assign(test, { blocks, resultRawCount: await raw.textContent(), resultScoreLabel: 'Practice percent correct', passagePositions: [31, 47, 76] });
 await screenshot(page, { style: screenshotStyle, path: path.join(out, `toeicread-results-${meta.device}-${meta.theme}.png`) });
}
async function fullTest(page, meta) {
 const test = await navigate(page, testRoute, { ...meta, mode: 'full' });
 await page.getByRole('radio', { name: 'Full test (100 questions)', exact: true }).check();
 await page.getByText('75:00', { exact: true }).waitFor();
 await page.getByRole('button', { name: 'Start module', exact: true }).click();
 await palette(page, 1, 100).waitFor();
 const session = await savedSession(page);
 assert.equal(session.stages.length, 1);
 assert.deepEqual(session.stages[0].questionIds, expectedIds);
 await correctAnswer(page, 0);
 await jump(page, 100, 100);
 await correctAnswer(page, 99);
 await submitFromLast(page, 'Submit module');
 await page.waitForURL('**' + testRoute + '/results');
 await page.getByText('2 / 100 correct', { exact: true }).waitFor();
 Object.assign(test, { count: 100, seconds: 4500, correct: 2 });
}
(async () => { try {
 browser = await chromium.launch();
 for (const theme of ['light', 'dark']) for (const device of ['desktop', 'mobile']) {
  await start();
  await (await fetch(base + '/toeic-reading/dashboard')).text();
  await sleep(3000);
  const context = await browser.newContext({ viewport: device === 'desktop' ? { width: 1215, height: 790 } : { width: 384, height: 640 }, deviceScaleFactor: device === 'mobile' ? 2 : 1, colorScheme: theme });
  context.setDefaultTimeout(60000);
  context.setDefaultNavigationTimeout(180000);
  await context.addCookies([{ name: 'tt-cc', value: 'US', url: base }, { name: 'tt-consent', value: 'denied', url: base }]);
  await context.addInitScript(t => localStorage.setItem('tigertest-theme', t), theme);
  const page = await context.newPage();
  page.on('pageerror', e => errors.push({ theme, device, route: page.url(), error: e.stack || String(e) }));
  await navigate(page, '/toeic-reading-practice-test', { theme, device });
  await page.locator('h1').waitFor();
  await screenshot(page, { style: screenshotStyle, path: path.join(out, `toeicread-landing-${device}-${theme}.png`) });
  const dash = await navigate(page, '/toeic-reading/dashboard', { theme, device });
  await page.getByRole('button', { name: /^75\s+Personal practice goal/ }).click();
  dash.chosenGoal = 75;
  await page.getByText('0/8', { exact: true }).waitFor({ timeout: 60000 });
  await page.getByText('Start with a grammar drill or the first 25 questions of Practice Test 1.', { exact: true }).waitFor();
  dash.examSpecificHeroCopy = true;
  dash.freshProgress = '0/8';
  await screenshot(page, { style: screenshotStyle, path: path.join(out, `toeicread-dashboard-${device}-${theme}.png`) });
  await splitTest(page, { theme, device });
  await fullTest(page, { theme, device });
  const drill = await navigate(page, '/toeic-reading/practice/1?level=exam', { theme, device });
  await page.locator('[role="group"] button[aria-pressed]').first().click();
  await page.getByRole('button', { name: 'Next Question', exact: true }).waitFor();
  drill.answerFeedback = true;
  const heldOut = await navigate(page, '/toeic-reading/test/2', { theme, device });
  await page.getByRole('heading', { name: 'TOEIC Reading Practice Test 2', exact: true }).waitFor();
  await page.getByRole('button', { name: /^Unlock with Premium/ }).waitFor();
  heldOut.premiumGate = true;
  await context.close();
 }
 await start();
 for (const route of ['/toeic-reading', '/toeic-reading/stats', '/toeic-reading/test/1/results', '/toeic-reading/test/2', '/og/toeicread', '/', '/tests', '/sitemaps/exams']) {
  const r = await fetch(base + route, { signal: AbortSignal.timeout(180000) });
  const body = await r.text();
  if (r.status !== 200) throw Error(route + ': ' + r.status);
  if (route === '/sitemaps/exams' && !body.includes('/toeic-reading-practice-test')) throw Error('Missing sitemap landing');
  report.push({ route, status: r.status });
 }
 if (!request.captureOnly) for (const suffix of ['desktop', 'desktop-dark', 'mobile', 'mobile-dark']) {
  const route = `/landing/toeicread-${suffix}.png`, r = await fetch(base + route), b = Buffer.from(await r.arrayBuffer());
  if (r.status !== 200 || b.subarray(1, 4).toString() !== 'PNG') throw Error('Missing PNG ' + route);
  report.push({ route, status: r.status, bytes: b.length });
 }
 // Same cold route flow on an unchanged reading exam to classify shared warnings.
 const baseline = [];
 for (const theme of ['light', 'dark']) {
  await start();
  await (await fetch(base + '/ielts-reading/dashboard')).text();
  await sleep(3000);
  const ctx = await browser.newContext({ viewport: { width: 1215, height: 790 }, colorScheme: theme });
  await ctx.addCookies([{ name: 'tt-cc', value: 'US', url: base }, { name: 'tt-consent', value: 'denied', url: base }]);
  ctx.setDefaultTimeout(60000);
  ctx.setDefaultNavigationTimeout(180000);
  await ctx.addInitScript(t => localStorage.setItem('tigertest-theme', t), theme);
  const page = await ctx.newPage();
  page.on('pageerror', e => baseline.push({ theme, route: page.url(), error: e.stack || String(e) }));
  for (const route of ['/ielts-reading-practice-test', '/ielts-reading/dashboard']) {
   await navigate(page, route, { baseline: true, theme }); await sleep(3000);
   await screenshot(page, { style: screenshotStyle, path: path.join(out, `baseline-ielts-${route.includes('dashboard') ? 'dashboard' : 'landing'}-${theme}.png`) });
  }
  await ctx.close();
 }
 fs.writeFileSync(path.join(out, 'baseline-root-diagnostics.json'), JSON.stringify(baseline, null, 2));
 fs.writeFileSync(path.join(out, 'routes.json'), JSON.stringify({ candidate: request.commit, tree: request.tree, captureOnly: !!request.captureOnly, routes: report, errors }, null, 2));
 } catch (error) {
  if (activePage && !activePage.isClosed()) {
   await activePage.screenshot({ path: path.join(out, 'failure-page.png'), fullPage: true }).catch(() => {});
   const state = await activePage.evaluate(() => ({ url: location.href, text: document.body.innerText, v2: localStorage.getItem('tigertest-v2') })).catch(e => ({ diagnosticError: String(e) }));
   fs.writeFileSync(path.join(out, 'failure-page-state.json'), JSON.stringify(state, null, 2));
  }
  throw error;
 } finally { if (browser) await browser.close(); await stop(); }
})().catch(e => { fs.writeFileSync(path.join(out, 'failure.json'), JSON.stringify({ error: String(e), report, errors }, null, 2)); console.error(e); process.exitCode = 1; });
