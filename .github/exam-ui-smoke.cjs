const assert = require('node:assert/strict');
const { spawn, execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const base = 'http://127.0.0.1:3123';
const out = path.resolve('ui-evidence');
fs.mkdirSync(out, { recursive: true });
const serverLog = fs.openSync(path.join(out, 'search-next.log'), 'w');
const server = spawn('node_modules/.bin/next', ['dev', '--hostname', '127.0.0.1', '--port', '3123'], {
  detached: true,
  stdio: ['ignore', serverLog, serverLog],
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1', NODE_OPTIONS: '--max-old-space-size=4096' },
});
fs.closeSync(serverLog);
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const report = { candidate: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), routes: [], errors: [] };
const resultPath = path.join(out, 'routes.json');
let browser;
let submitted = 0;

async function ready() {
  const deadline = Date.now() + 180000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null || server.signalCode) throw Error('Next dev stopped before it was ready');
    try {
      const res = await fetch(base + '/robots.txt', { signal: AbortSignal.timeout(5000) });
      await res.arrayBuffer();
      if (res.ok) return;
    } catch {}
    await delay(500);
  }
  throw Error('Next dev did not become ready');
}

async function closeServer() {
  if (server.exitCode === null && !server.signalCode) {
    const stopped = new Promise(resolve => server.once('exit', resolve));
    try { process.kill(-server.pid, 'SIGTERM'); } catch (err) { if (err.code !== 'ESRCH') throw err; }
    if (await Promise.race([stopped.then(() => true), delay(5000).then(() => false)])) return;
    try { process.kill(-server.pid, 'SIGKILL'); } catch (err) { if (err.code !== 'ESRCH') throw err; }
    await Promise.race([stopped, delay(2000)]);
  }
}

async function check() {
  await ready();
  browser = await chromium.launch();
  const context = await browser.newContext({ locale: 'en-US', serviceWorkers: 'block' });
  await context.addCookies([{ name: 'tt-cc', value: 'US', url: base }, { name: 'tt-consent', value: 'denied', url: base }]);
  await context.route('**/*', route => {
    const { origin, pathname } = new URL(route.request().url());
    if (origin !== base) return route.abort();
    if (pathname === '/api/feedback/test-request') {
      submitted++;
      return route.abort();
    }
    if (pathname.startsWith('/api/analytics/') || pathname.startsWith('/_vercel/insights/')) {
      return route.fulfill({ status: 204, body: '' });
    }
    return route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  page.setDefaultNavigationTimeout(180000);
  const response = await page.goto(base, { waitUntil: 'load' });
  assert.equal(response.status(), 200);
  const box = page.getByPlaceholder('Search for your test', { exact: true });
  await box.waitFor();
  await page.waitForFunction(() => {
    const input = document.querySelector('input[role="combobox"]');
    return input && Object.keys(input).some(key => key.startsWith('__reactProps$'));
  }, null, { timeout: 60000 });
  const hasRequest = page.locator('#missing-test-email');
  const unavailable = page.getByText(/We don.t have .+ yet\. Closest matches:/);
  // The deliberately missing term proves hydration and exercises the 800 ms settle timer.
  const absent = 'zzqvzxwtn';
  await box.fill(absent);
  await hasRequest.waitFor();
  await page.getByText('Are we missing your test?', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Let me know', exact: true }).waitFor();
  assert.equal(await page.getByRole('option').count(), 0);
  report.routes.push({ route: '/', query: absent, hits: 0, requestVisible: true });

  const first = page.getByRole('option').first();
  async function matching(term, key, name) {
    await box.fill(term);
    const top = page.locator('#hit-' + key);
    await top.getByRole('button', { name: new RegExp(name) }).waitFor();
    // A partial match also shows the result immediately, but incorrectly adds the form after settling.
    await page.waitForTimeout(1250);
    assert.equal(await first.getAttribute('id'), 'hit-' + key);
    assert.equal(await hasRequest.count(), 0);
    assert.equal(await unavailable.count(), 0);
    const label = await top.innerText();
    report.routes.push({ route: '/', query: term, first: label, requestVisible: false });
    return top.getByRole('button');
  }

  await matching('PRC pharmacist', 'phpharm', 'Pharmacist Board Exam Reviewer');
  const target = await matching('TOEFL Reading Prc', 'toeflread', 'TOEFL Reading Practice Test');
  await Promise.all([page.waitForURL(base + '/toefl-reading/dashboard'), target.click()]);
  await page.getByRole('heading', { name: 'What score are you aiming for?' }).waitFor({ timeout: 60000 });
  const goal = page.getByRole('button', { name: /^75\s+About 38 of 50 correct$/ });
  await goal.click();
  await page.getByText('0/9', { exact: true }).waitFor();
  await page.locator('a[href="/toefl-reading/test/1"]').first().waitFor({ state: 'visible' });
  const locale = await page.locator('html').getAttribute('lang');
  assert.match(locale, /^en(?:-US)?$/i);
  report.routes.push({ route: new URL(page.url()).pathname, goal: 75, progress: '0/9', locale, practiceTest: '/toefl-reading/test/1' });
  assert.equal(submitted, 0);
}

(async () => {
  try {
    await check();
    report.status = 'passed';
  } catch (error) {
    report.status = 'failed';
    report.errors.push(String(error.stack || error));
    process.exitCode = 1;
  } finally {
    report.requestsSubmitted = submitted;
    fs.writeFileSync(resultPath, JSON.stringify(report, null, 2));
    if (browser) await browser.close();
    await closeServer();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
