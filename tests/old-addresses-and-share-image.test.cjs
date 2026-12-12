// Dec 2026 404 audit: old or misspelled addresses 301 to the page that replaced
// them, and the state landings' share card is /og/<family>, not /og/%2Fog%2F<family>.
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync, statSync, existsSync } = require('node:fs');
const path = require('node:path');
require('tsx/cjs');

const { shareImageUrl } = require('../lib/shareImageUrl.ts');

function sourceFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name.startsWith('.')) continue;
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) sourceFiles(p, out);
    else if (/\.tsx?$/.test(name)) out.push(p);
  }
  return out;
}

test('shareImageUrl is called with a bare id, never an /og/ path', () => {
  const offenders = [...sourceFiles('app'), ...sourceFiles('components'), ...sourceFiles('lib')].filter((f) =>
    /shareImageUrl\(\s*[`'"]\/og\//.test(readFileSync(f, 'utf8')),
  );
  assert.deepEqual(offenders, []);
});

test('the state landing families get a plain /og/<family> card', () => {
  for (const family of ['realestate', 'insurance', 'pnc', 'notary']) {
    const url = shareImageUrl(family);
    assert.ok(url.startsWith(`/og/${family}?`), url);
    assert.doesNotMatch(url, /%2F/i);
  }
});

test('each old address redirects permanently to a page that exists', async () => {
  const config = require('../next.config.ts').default;
  const redirects = await config.redirects();
  const src = readFileSync('next.config.ts', 'utf8');
  const start = src.indexOf('Dec 2026 404 audit');
  const block = src.slice(start, src.indexOf('];', start));
  const sources = [...block.matchAll(/source: "([^"]+)"/g)].map((m) => m[1]);
  assert.ok(sources.length >= 14, `found ${sources.length}`);
  for (const source of sources) {
    const r = redirects.find((x) => x.source === source);
    assert.ok(r, `${source}: no redirect`);
    assert.equal(r.permanent, true, source);
    assert.notEqual(r.destination, source);
    assert.ok(!existsSync(path.join('app', source)), `${source} is a live page`);
    const dest = r.destination;
    const isTopicPage = dest.startsWith('/questions/');
    assert.ok(isTopicPage || existsSync(path.join('app', dest)), `${source} -> ${dest}: no such page`);
  }
});
