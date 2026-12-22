// The real Firestore client over REST, against a small local server that
// answers like Firestore: a create of an existing document is HTTP 409.
require('tsx/cjs');
const assert = require('node:assert/strict');
const http = require('node:http');
const { test, before, after } = require('node:test');
const { Firestore } = require('firebase-admin/firestore');
const { GoogleAuth } = require('google-auth-library');
const { createOnce } = require('../lib/server/createOnce.ts');

const docs = new Map();
let commits = 0;
let onCommit = null;
const now = () => new Date().toISOString();
const server = http.createServer((req, res) => {
  let raw = '';
  req.on('data', d => { raw += d; });
  req.on('end', () => {
    const body = raw ? JSON.parse(raw) : {};
    const send = (status, value) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(value)); };
    if (req.url.includes(':beginTransaction')) return send(200, { transaction: 'dHg=' });
    if (req.url.includes(':rollback')) return send(200, {});
    if (req.url.includes(':batchGet')) {
      return send(200, body.documents.map((name, i) => ({
        ...(i === 0 && body.newTransaction ? { transaction: 'dHg=' } : {}), readTime: now(),
        ...(docs.has(name) ? { found: { name, fields: docs.get(name), createTime: now(), updateTime: now() } } : { missing: name }),
      })));
    }
    commits++;
    onCommit?.(body);
    for (const { update } of body.writes ?? []) {
      if (docs.has(update.name)) return send(409, { error: { code: 409, status: 'ALREADY_EXISTS', message: `Document already exists: ${update.name}` } });
      docs.set(update.name, update.fields);
    }
    return send(200, { writeResults: (body.writes ?? []).map(() => ({ updateTime: now() })), commitTime: now() });
  });
});

let db;
const realGetClient = GoogleAuth.prototype.getClient;
const saved = {};
before(async () => {
  for (const k of ['HTTP_PROXY', 'http_proxy']) { saved[k] = process.env[k]; delete process.env[k]; }
  GoogleAuth.prototype.getClient = async () => ({ getRequestHeaders: async () => new Headers({ authorization: 'Bearer test' }) });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  db = new Firestore({ projectId: 'p', preferRest: true, host: '127.0.0.1', port: server.address().port, ssl: false });
});
after(() => {
  GoogleAuth.prototype.getClient = realGetClient;
  for (const [k, v] of Object.entries(saved)) if (v !== undefined) process.env[k] = v;
  server.closeAllConnections();
  server.close();
});

test('creates a new document, and leaves an existing one alone without trying to write', { timeout: 20000 }, async () => {
  const ref = db.collection('c').doc('a');
  assert.equal(await createOnce(db, ref, { n: 'first' }), true);
  const before = commits;
  assert.equal(await createOnce(db, ref, { n: 'second' }), false);
  assert.ok(commits - before <= 1, 'no retry storm');
  assert.equal((await ref.get()).data().n, 'first');
});

test('losing a race to create the document settles as false', { timeout: 20000 }, async () => {
  const ref = db.collection('c').doc('b');
  onCommit = body => { onCommit = null; docs.set(body.writes[0].update.name, { n: { stringValue: 'winner' } }); };
  assert.equal(await createOnce(db, ref, { n: 'loser' }), false);
  assert.equal((await ref.get()).data().n, 'winner');
});
