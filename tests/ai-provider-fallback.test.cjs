require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const { AiSession, claudePrices } = require('../lib/server/ai.ts');
const { AiUnavailable, refusalReason, budgetWindow, remainingUsd, OPENAI_STOP_AT_USD, OPENAI_MONTHLY_LIMIT_USD, OPENAI_UNTRACKED_USD, COMBINED_MONTHLY_LIMIT_USD } = require('../lib/ai/budget.ts');
const { STOP_AT_USD, MONTHLY_LIMIT_USD, UNTRACKED_USD } = require('../lib/apiBudget.ts');
const { toResponses, fromResponses } = require('../lib/ai/protocol.ts');
const { AiLedger } = require('../lib/server/aiBudget.ts');

const ask = { model: 'test', system: 'Write a short answer.', max_tokens: 100, messages: [{ role: 'user', content: 'Hello' }] };
const reply = { id: 'msg', model: 'test', type: 'message', role: 'assistant', content: [{ type: 'text', text: 'Hello' }], stop_reason: 'end_turn', usage: { input_tokens: 100, output_tokens: 10 } };
function ledger(limits = { claude: 5, openai: 5 }) {
  const charged = { claude: 0, openai: 0 };
  return { charged,
    async available(p) { return limits[p] - charged[p]; },
    async reserve(p, n) {
      if (charged[p] + n > limits[p]) throw new AiUnavailable('empty');
      charged[p] += n;
      return async (actual) => { charged[p] -= n - actual; };
    } };
}
async function configured(fn) {
  const keys = ['ANTHROPIC_API_KEY', 'OPENAI_API_KEY', 'OPENAI_TEXT_MODEL', 'OPENAI_INPUT_USD_PER_MTOK', 'OPENAI_OUTPUT_USD_PER_MTOK'];
  const saved = Object.fromEntries(keys.map(k => [k, process.env[k]]));
  Object.assign(process.env, { ANTHROPIC_API_KEY: 'test-claude', OPENAI_API_KEY: 'test-openai', OPENAI_TEXT_MODEL: 'test-openai-model', OPENAI_INPUT_USD_PER_MTOK: '2', OPENAI_OUTPUT_USD_PER_MTOK: '10' });
  try { await fn(); } finally { for (const k of keys) saved[k] === undefined ? delete process.env[k] : process.env[k] = saved[k]; }
}
const openaiReply = { id: 'resp', model: 'test-openai-model', status: 'completed', output: [{ type: 'message', content: [{ type: 'output_text', text: 'Hello' }] }], usage: { input_tokens: 100, output_tokens: 10 } };

test('OpenAI has its own calendar-month window that resets on the first', () => {
  const w = budgetWindow('openai', new Date('2027-01-20T12:00:00Z'));
  assert.equal(w.path, 'openaiSpend/2027-01');
  assert.equal(w.limit, OPENAI_STOP_AT_USD);
  assert.equal(w.expiresAt, Date.UTC(2027, 1, 1));
  assert.equal(remainingUsd(w, { totalUsd: OPENAI_STOP_AT_USD - 1 }, 'source-triage'), 1);
  assert.equal(remainingUsd(w, { totalUsd: OPENAI_STOP_AT_USD }, 'source-triage'), 0);
  assert.equal(budgetWindow('openai', new Date('2027-02-01T00:00:00Z')).path, 'openaiSpend/2027-02');
  // December 2026 counts the old grant's spend.
  assert.equal(budgetWindow('openai', new Date('2026-12-20')).untracked, 50);
  assert.equal(budgetWindow('claude', new Date('2027-01-20')).path, 'apiSpend/2027-01');
});

test('each provider stays under its $200 and both together under $400 a month', () => {
  assert.ok(STOP_AT_USD <= MONTHLY_LIMIT_USD && MONTHLY_LIMIT_USD <= 200);
  assert.ok(OPENAI_STOP_AT_USD <= OPENAI_MONTHLY_LIMIT_USD && OPENAI_MONTHLY_LIMIT_USD <= 200);
  assert.ok(STOP_AT_USD + OPENAI_STOP_AT_USD <= COMBINED_MONTHLY_LIMIT_USD);
  assert.equal(COMBINED_MONTHLY_LIMIT_USD, 400);
  // Untracked spend only lowers what is left, never raises a line.
  for (const v of [...Object.values(UNTRACKED_USD), ...Object.values(OPENAI_UNTRACKED_USD)]) assert.ok(v >= 0);
});

test('budget exhaustion and billing errors fall back to regular Responses', () => configured(async () => {
  for (const mode of ['budget', 'billing', 'rate']) {
    const l = ledger({ claude: mode === 'budget' ? 0 : 5, openai: 5 });
    const calls = [];
    const ai = new AiSession(l, 'source-triage', 1, async (url, init) => {
      calls.push(url);
      if (url.includes('anthropic')) return new Response(JSON.stringify({ error: { message: 'credit balance is too low' } }), { status: mode === 'rate' ? 429 : 400 });
      const body = JSON.parse(init.body);
      assert.equal(body.store, false);
      assert.equal(body.model, 'test-openai-model');
      return Response.json(openaiReply);
    });
    assert.equal((await ai.create(ask)).content[0].text, 'Hello');
    assert.equal(ai.lastProvider, 'openai');
    assert.equal(l.charged.claude, 0);
    assert.ok(l.charged.openai > 0);
    assert.ok(calls.every(u => !u.includes('codex')));
  }
}));

test('Claude works alone and OpenAI-only works without Claude credentials', () => configured(async () => {
  delete process.env.OPENAI_API_KEY;
  const ai = new AiSession(ledger(), 'source-triage', 1, async () => Response.json(reply));
  assert.equal((await ai.create(ask)).model, 'test');
  process.env.OPENAI_API_KEY = 'test'; delete process.env.ANTHROPIC_API_KEY;
  const other = new AiSession(ledger(), 'source-triage', 1, async () => Response.json(openaiReply));
  assert.equal((await other.create(ask)).model, 'test-openai-model');
}));

test('both empty, unknown jobs and ledger failures make no API call', () => configured(async () => {
  let calls = 0;
  const ai = new AiSession(ledger({ claude: 0, openai: 0 }), 'daily-brief', 1, async () => { calls++; });
  await assert.rejects(ai.create(ask), AiUnavailable);
  const broken = new AiSession({ available: async () => 1, reserve: async () => { throw new Error('ledger offline'); } }, 'daily-brief', 1, async () => { calls++; });
  await assert.rejects(broken.create(ask), /ledger offline/);
  assert.equal(calls, 0);
  assert.equal(remainingUsd({ limit: 200, untracked: 0 }, {}, 'unknown'), 0);
}));

test('ambiguous network outcomes retain reservations and never permit concurrent run overspend', () => configured(async () => {
  const l = ledger(); let calls = 0;
  const ai = new AiSession(l, 'daily-brief', 0.13, async () => { calls++; throw new Error('timeout'); });
  const outcomes = await Promise.allSettled([ai.create(ask), ai.create(ask)]);
  assert.ok(outcomes.every(r => r.status === 'rejected'));
  assert.ok(l.charged.claude + l.charged.openai <= 0.13);
  assert.ok(calls <= 2);
  assert.ok(l.charged.claude > 0);
}));

test('invalid requests do not fall back; billable malformed responses remain charged', () => configured(async () => {
  let calls = 0; const l = ledger();
  const bad = new AiSession(l, 'daily-brief', 1, async () => { calls++; return new Response('invalid schema', { status: 400 }); });
  await assert.rejects(bad.create(ask), /rejected/);
  assert.equal(calls, 1);
  const missing = new AiSession(l, 'daily-brief', 1, async () => Response.json({ content: [] }));
  await assert.rejects(missing.create(ask), /Missing API usage/);
  assert.ok(l.charged.claude > 0);
}));

test('protocol preserves tool calls, results, schema and web citations', () => {
  const body = toResponses({ ...ask, messages: [{ role: 'assistant', content: [{ type: 'tool_use', id: 'call1', name: 'Read', input: { file: 'a' } }] }, { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'call1', content: 'Evidence' }] }], tools: [{ name: 'Read', input_schema: { type: 'object' } }], output_config: { format: { type: 'json_schema', schema: { type: 'object' } } } }, 'test');
  assert.equal(body.input[0].call_id, body.input[1].call_id);
  assert.equal(body.input[1].output, 'Evidence');
  assert.equal(body.text.format.strict, true);
  assert.throws(() => toResponses({ ...ask, messages: [{ role: 'user', content: [{ type: 'image' }] }] }, 'test'), /Unsupported/);
  const r = fromResponses({ ...openaiReply, output: [{ type: 'web_search_call', action: { sources: [{ url: 'https://example.org' }] } }, { type: 'message', content: [{ type: 'output_text', text: 'Answer', annotations: [{ type: 'url_citation', url: 'https://example.org', title: 'Official' }] }] }] });
  assert.equal(r.usage.server_tool_use.web_search_requests, 1);
  assert.equal(r.content[1].citations[0].url, 'https://example.org');
  assert.throws(() => fromResponses({ ...openaiReply, status: 'incomplete' }), /did not complete/);
});

// Serial transaction mock: exercise the real reservation/settlement code, including idempotence.
function firestore() {
  const docs = new Map(); let queue = Promise.resolve();
  const ref = (path) => ({ path, collection: (c) => ({ doc: (id) => ref(`${path}/${c}/${id}`) }), get: async () => ({ data: () => docs.get(path) }) });
  return { docs, doc: ref, runTransaction(fn) { const next = queue.then(() => fn({ get: r => r.get(), set: (r, d, options) => docs.set(r.path, options?.merge ? { ...docs.get(r.path), ...d } : d) })); queue = next.catch(() => {}); return next; } };
}
test('atomic ledger prevents parallel overbooking and settles once', async () => {
  const db = firestore();
  const month = budgetWindow('openai').path;
  // Leave $1 of room in this month's OpenAI window.
  const w = budgetWindow('openai');
  db.docs.set(month, { totalUsd: w.limit - w.untracked - 1, jobs: {} });
  const a = new AiLedger(db, 'source-triage'), b = new AiLedger(db, 'source-triage');
  const results = await Promise.allSettled([a.reserve('openai', 0.75, 1000), b.reserve('openai', 0.75, 1000)]);
  assert.equal(results.filter(r => r.status === 'fulfilled').length, 1);
  const settle = results.find(r => r.status === 'fulfilled').value;
  await settle(0.25); await settle(0.25);
  assert.ok(Math.abs(db.docs.get(month).totalUsd - (w.limit - w.untracked - 0.75)) < 1e-9);
  assert.ok(Math.abs(await a.available('openai') - 0.75) < 1e-9);
  await assert.rejects(a.reserve('openai', 0.8, 1000), AiUnavailable);
});

test('existing Anthropic SDK consumes gateway streams, including a tool round trip', async () => {
  const Anthropic = require('@anthropic-ai/sdk').default;
  const { createAiGateway } = require('../lib/server/aiGateway.ts');
  let turns = 0;
  const server = createAiGateway({ create: async (a) => {
    turns++;
    if (turns === 1) return { ...reply, content: [{ type: 'thinking', thinking: 'Read the source.', signature: 'signed' }, { type: 'tool_use', id: 'call-read', name: 'Read', input: { file: 'sources.md' } }], stop_reason: 'tool_use' };
    assert.equal(a.messages[1].content[0].tool_use_id, 'call-read');
    return reply;
  } }, 'local-test-token');
  const handler = server.listeners('request')[0];
  const transport = async (url, init) => {
    const request = new Request(url, init);
    const payload = Buffer.from(await request.text());
    const req = { url: new URL(url).pathname, headers: Object.fromEntries(request.headers), async *[Symbol.asyncIterator]() { yield payload; } };
    let status = 200, headers = {}, text = '';
    const res = { writeHead(code, h = {}) { status = code; Object.assign(headers, h); return this; }, setHeader(k, v) { headers[k] = v; }, end(body = '') { text = body; } };
    await handler(req, res);
    return new Response(text, { status, headers });
  };
  const baseURL = 'http://test.gateway';
  const unauthorized = await transport(`${baseURL}/v1/messages`, { method: 'POST', body: '{}' });
  assert.equal(unauthorized.status, 401);
  const client = new Anthropic({ apiKey: 'local-test-token', baseURL, maxRetries: 0, fetch: transport });
    const streamed = await client.messages.create({ ...ask, stream: true });
    const seen = [];
    for await (const e of streamed) seen.push(e);
    // The CLI keeps only what arrives as deltas, so the signature must be one.
    const delta = (t) => seen.find(e => e.type === 'content_block_delta' && e.delta.type === t)?.delta;
    assert.equal(delta('thinking_delta').thinking, 'Read the source.');
    assert.equal(delta('signature_delta').signature, 'signed');
    const call = seen.find(e => e.type === 'content_block_delta' && e.delta.type === 'input_json_delta');
    assert.equal(JSON.parse(call.delta.partial_json).file, 'sources.md');
    assert.equal(seen.find(e => e.type === 'message_delta').delta.stop_reason, 'tool_use');
    const final = await client.messages.create({ ...ask, messages: [{ role: 'assistant', content: [{ type: 'tool_use', id: 'call-read', name: 'Read', input: {} }] }, { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'call-read', content: 'Official source' }] }] });
    assert.equal(final.content[0].text, 'Hello');
});

test('the gateway passes a refused request on with its own status, not as a server error', () => configured(async () => {
  const { createAiGateway } = require('../lib/server/aiGateway.ts');
  const post = async (upstreamStatus) => {
    const l = ledger();
    const ai = new AiSession(l, 'question-audit', 5, async () => new Response('{"error":{"message":"private detail"}}', { status: upstreamStatus }));
    const handler = createAiGateway(ai, 'local-test-token').listeners('request')[0];
    let status = 200, text = '';
    const res = { writeHead(code) { status = code; return this; }, setHeader() {}, end(body = '') { text = body; } };
    const payload = Buffer.from(JSON.stringify(ask));
    await handler({ url: '/v1/messages', headers: { 'x-api-key': 'local-test-token' }, async *[Symbol.asyncIterator]() { yield payload; } }, res);
    return { status, body: JSON.parse(text), charged: l.charged };
  };
  const refused = await post(400);
  assert.equal(refused.status, 400);
  assert.equal(refused.body.error.type, 'invalid_request_error');
  assert.doesNotMatch(refused.body.error.message, /private detail/);
  assert.deepEqual(refused.charged, { claude: 0, openai: 0 }, 'a refused request costs nothing');
  assert.equal((await post(429)).status, 402, 'with both providers out, the CLI is told so');
}));

test('only a fix run that recorded what it found uses up an attempt, and a failed one shows red', () => {
  const fs = require('node:fs');
  const src = fs.readFileSync('scripts/question-audit.ts', 'utf8');
  const notes = src.slice(src.indexOf('if (NOTES) {'), src.indexOf('recorded ${n} fix notes'));
  assert.match(notes, /attempts: \(\(snap\.data\(\)!\.attempts as number \| undefined\) \?\? 0\) \+ \(args\.includes\("--no-attempt"\) \? 0 : 1\)/);
  assert.equal(src.match(/attempts:[^,\n]*\?\? 0\) \+/g).length, 1, 'attempts are counted in one place');
  const yml = fs.readFileSync('.github/workflows/question-audit.yml', 'utf8');
  assert.match(yml, /always\(\) && \(steps\.fix\.outcome == 'failure' \|\| steps\.verify\.outcome == 'failure'\)/);
  // A second review that stopped early judged nothing, so it uses up no attempt.
  assert.match(yml, /steps\.verify\.outcome == 'failure' && '--no-attempt'/);
});

test('Claude usage is charged at list price, cached tokens included, and betas are sent on', () => configured(async () => {
  const run = async (model, usage) => {
    const l = ledger({ claude: 100, openai: 0 }); let sent;
    const ai = new AiSession(l, 'question-audit', 100, async (_url, init) => { sent = init.headers; return Response.json({ ...reply, usage }); });
    await ai.create({ ...ask, model, max_tokens: 16000 }, 'some-beta');
    assert.equal(sent['anthropic-beta'], 'some-beta');
    return l.charged.claude;
  };
  // Opus: 1,000 in at $4, 2,000 out at $20, 10,000 written at $8, 20,000 read at $0.20 a million.
  const opus = await run('claude-opus-test', { input_tokens: 1000, output_tokens: 2000, cache_creation_input_tokens: 10000, cache_read_input_tokens: 20000 });
  assert.ok(Math.abs(opus - (0.004 + 0.04 + 0.08 + 0.004)) < 1e-9, String(opus));
  // Haiku over 100,000 prompt tokens has its own price. The charge never passes the reservation.
  assert.equal(claudePrices('claude-haiku-test', 100_001).input, 0.5);
  assert.equal(claudePrices('claude-haiku-test', 100_000).input, 0.1);
}));

test('a refusal is logged with its reason but nothing quoted from the request', () => {
  assert.equal(refusalReason(JSON.stringify({ error: { message: 'messages.3: Invalid `signature` in "secret text" block' } })), 'messages.3: Invalid `...` in "..." block');
  assert.equal(refusalReason('not json'), '');
});

const inToolResult = (block) => ({ ...ask, messages: [
  { role: 'assistant', content: [{ type: 'tool_use', id: 'read', name: 'Read', input: {} }] },
  { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'read', content: [block] }] },
] });

test('a picture is sent to Claude and reserved at its token ceiling, not by its bytes', () => configured(async () => {
  const { MAX_IMAGE_TOKENS, inputTokenBound } = require('../lib/ai/media.ts');
  const data = 'A'.repeat(2_000_000);
  const withPicture = inToolResult({ type: 'image', source: { type: 'base64', media_type: 'image/png', data } });
  const { tokens, images } = inputTokenBound(withPicture);
  assert.equal(images, 1);
  assert.ok(tokens >= MAX_IMAGE_TOKENS && tokens < MAX_IMAGE_TOKENS + 2000, String(tokens));
  let sent;
  const ai = new AiSession(ledger(), 'question-audit', 1, async (_url, init) => { sent = JSON.parse(init.body); return Response.json(reply); });
  await ai.create(withPicture);
  assert.equal(sent.messages[1].content[0].content[0].source.data, data, 'the picture arrives whole');
  // OpenAI gets text only, so it is never asked to judge a picture it cannot see.
  let calls = 0;
  const noClaude = new AiSession(ledger({ claude: 0, openai: 5 }), 'question-audit', 1, async () => { calls++; return Response.json(openaiReply); });
  await assert.rejects(noClaude.create(withPicture), AiUnavailable);
  assert.equal(calls, 0);
}));

test('a whole PDF becomes a note, so the run goes on', () => configured(async () => {
  const { PDF_NOTE } = require('../lib/ai/media.ts');
  let sent;
  const ai = new AiSession(ledger(), 'question-audit', 1, async (_url, init) => { sent = JSON.parse(init.body); return Response.json(reply); });
  await ai.create(inToolResult({ type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: 'B'.repeat(5000) } }));
  assert.deepEqual(sent.messages[1].content[0].content, [{ type: 'text', text: PDF_NOTE }]);
}));

test('a Claude reservation covers the dearest charge and no more', () => configured(async () => {
  const { inputTokenBound } = require('../lib/ai/media.ts');
  let reserved;
  const l = { available: async () => 100, reserve: async (_p, usd) => { reserved = usd; return async () => {}; } };
  const big = { ...ask, model: 'claude-opus-test', max_tokens: 16000 };
  await new AiSession(l, 'question-audit', 100, async () => Response.json(reply)).create(big);
  const p = claudePrices(big.model);
  const dearest = ((inputTokenBound(big).tokens + 8192) * p.input * 2 + 16000 * p.output) / 1e6;
  assert.ok(Math.abs(reserved - dearest) < 1e-3, `${reserved} against ${dearest}`);
}));

test('a long conversation is held at its real token count, not its bytes, when bytes would stop the run', () => configured(async () => {
  // 400,000 bytes would hold $3.20 or more at Opus prices; 100,000 real tokens hold about $0.95.
  const long = { ...ask, model: 'claude-opus-test', max_tokens: 16000, messages: [{ role: 'user', content: 'a'.repeat(400_000) }] };
  const run = async (count, extra = {}, limits) => {
    const urls = [], held = []; let counted;
    const l = ledger(limits);
    const reserve = l.reserve;
    l.reserve = (p, n) => { held.push(n); return reserve(p, n); };
    const ai = new AiSession(l, 'question-audit', 2, async (url, init) => {
      urls.push(url);
      if (/count_tokens|input_tokens/.test(url)) { counted = JSON.parse(init.body); return count(); }
      return Response.json(url.includes('anthropic') ? reply : openaiReply);
    });
    const result = await ai.create({ ...long, ...extra }).catch((e) => e);
    return { urls, held, counted, result };
  };
  const ok = () => Response.json({ input_tokens: 100_000 });
  const claude = await run(ok);
  assert.equal(claude.result.content[0].text, 'Hello');
  assert.deepEqual(claude.urls, ['https://api.anthropic.com/v1/messages/count_tokens', 'https://api.anthropic.com/v1/messages']);
  assert.ok(Math.abs(claude.held[0] - ((110_000 + 8192) * 8 + 16000 * 20) / 1e6) < 1e-5, String(claude.held[0]));
  assert.ok(!('max_tokens' in claude.counted) && !('stream' in claude.counted), 'only fields the count accepts are sent');
  // No count, or one that is still too dear: the cap holds and nothing billable is sent.
  for (const bad of [() => new Response('{}', { status: 400 }), () => { throw new Error('offline'); }, () => Response.json({ input_tokens: 390_000 })]) {
    const r = await run(bad);
    assert.ok(r.result instanceof AiUnavailable);
    assert.ok(r.urls.every((u) => /count_tokens|input_tokens/.test(u)));
    assert.equal(r.held.length, 0);
  }
  // A short request needs no count.
  assert.equal((await run(ok, { messages: ask.messages })).urls.length, 1);
  // ChatGPT takes over when Claude has no key, and is counted the same way.
  delete process.env.ANTHROPIC_API_KEY;
  const openai = await run(ok);
  assert.deepEqual(openai.urls, ['https://api.openai.com/v1/responses/input_tokens', 'https://api.openai.com/v1/responses']);
  assert.ok(!('max_output_tokens' in openai.counted) && !('store' in openai.counted));
}));

test('a maintenance agent asks Claude again after a timeout or a busy reply, and the log names every reason', () => configured(async () => {
  const { AGENT_PATIENCE } = require('../lib/server/ai.ts');
  const patience = { ...AGENT_PATIENCE, retryWaitMs: 0 };
  const picture = inToolResult({ type: 'image', source: { type: 'base64', media_type: 'image/png', data: 'AAAA' } });
  const timeout = () => { throw new DOMException('timed out', 'TimeoutError'); };
  for (const fail of [timeout, () => new Response('{}', { status: 529 }), () => new Response('{}', { status: 429 })]) {
    let calls = 0;
    const ai = new AiSession(ledger(), 'question-audit', 5, async () => ++calls === 1 ? fail() : Response.json(reply), patience);
    assert.equal((await ai.create(picture)).content[0].text, 'Hello');
    assert.equal(calls, 2);
    assert.equal(ai.lastProvider, 'claude');
  }
  // Still down after the retries: it stops, keeps what it may owe and says why.
  let calls = 0; const l = ledger();
  const down = new AiSession(l, 'question-audit', 5, async () => { calls++; return timeout(); }, patience);
  await assert.rejects(down.create(picture), /claude gave no answer in 290 s.*Only Claude can read the pictures/);
  assert.equal(calls, 1 + AGENT_PATIENCE.retries);
  assert.ok(l.charged.claude > 0);
  // Out of credit is not a passing fault, so it goes straight to OpenAI.
  const urls = [];
  const broke = new AiSession(ledger(), 'question-audit', 5, async (url) => { urls.push(url); return url.includes('anthropic') ? new Response('{"error":{"message":"credit balance is too low"}}', { status: 400 }) : Response.json(openaiReply); }, patience);
  await broke.create(ask);
  assert.equal(urls.length, 2);
  // The site itself does not wait: a page request has its own time limit.
  calls = 0;
  await assert.rejects(new AiSession(ledger({ claude: 5, openai: 0 }), 'daily-brief', 5, async () => { calls++; return timeout(); }).create(ask), AiUnavailable);
  assert.equal(calls, 1);
  assert.match(require('node:fs').readFileSync('scripts/ai-cli.ts', 'utf8'), /cap, fetch, AGENT_PATIENCE\)/);
}));
