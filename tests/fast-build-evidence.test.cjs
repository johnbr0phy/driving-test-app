const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");

// The saved workflow runs in an async host with an agent scheduler. Stub that
// boundary and keep the real decisions, including the prebuilt path.
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const run = new AsyncFunction("args", "phase", "log", "agent", "pipeline", "parallel",
  readFileSync(".claude/workflows/fast-build-tests.js", "utf8").replace(/^export /, ""));

async function scenario({ absent, partial, objections = 0, checks = [], fixed = 1, parts = 2, ids, resume, factsReady, added = "", samples = [] } = {}) {
  const calls = [];
  const prompts = {};
  const models = {};
  const clean = { complete: true, pass: true, overall: "120/200 (60%)", agreement: 1, cues: [], giveaways: [], disagreements: [], reread: [], flagged: [] };
  const picks = ids ? { ids, resume, factsReady } : { prebuilt: ["demo"] };
  const result = await run({ branch: "trial", ...picks }, () => {}, () => {},
    async (prompt, { label, model }) => {
      const step = label.split(":")[0];
      calls.push(step);
      (prompts[step] ||= []).push(prompt);
      models[step] = model;
      if (absent === step) return null;
      const ok = { id: "demo", status: "ok", reason: "" };
      if (step === "duplicate-check") return { buildable: ids, dropped: [] };
      if (step === "fact-gate") return { cut: [], short: [] };
      if (step === "research" || step === "source-refresh") return { ...ok, notes: added };
      if (step === "packets" || step === "write") return { ...ok, notes: "data/demo-questions.json" };
      if (step === "sample-check") return { ...clean, ...samples.shift() };
      if (step === "read-check") return { ...clean, ...checks.shift() };
      if (step === "evidence-collect") return { ...ok, parts };
      if (step === "evidence-read") return { ...ok, objections: objections-- > 0 ? [{ questionId: "D-1", problem: "Two keys" }] : [] };
      if (/-(fix|replace)$/.test(step)) return { ...ok, changed: fixed };
      if (step === "evidence-verify") return { ...ok, notes: partial || "difficulty: 200/200 recorded; 200/200 verified, 0 missing, 0 blocked" };
      return ok;
    },
    async (items, build) => Promise.all(items.map(build)), async jobs => Promise.all(jobs.map(job => job())));
  return { calls, prompts, models, ...result };
}
const reads = calls => calls.filter(c => c !== "opts-scout" && /^(evidence|opts|novice|blind|read)-/.test(c));
const REREAD = ["opts-read", "novice-read", "blind-read", "read-check"];

test("even prebuilt exams need the collector, reader and whole-bank verdict", async () => {
  for (const absent of ["packets", "read-check", "evidence-collect", "evidence-read", "evidence-verify"]) {
    const outcome = await scenario({ absent });
    assert.equal(outcome.failed.length, 1, absent);
    assert.ok(!outcome.calls.includes("integrate"));
  }
  for (const partial of [
    "difficulty: 200/200 recorded; 0/0 verified, 0 missing, 0 blocked",
    "difficulty: 200/200 recorded; 199/200 verified, 1 missing, 0 blocked",
    "200/200 verified, 0 missing, 0 blocked",
    "difficulty: 199/200 recorded; 200/200 verified, 0 missing, 0 blocked",
  ]) {
    assert.equal((await scenario({ partial })).ready.length, 0, partial);
  }
  assert.equal((await scenario()).ready.length, 1);
});

test("a clean build reads each kind once and gives no reader the bank or its key", async () => {
  const result = await scenario({ ids: ["demo"] });
  assert.equal(result.ready.length, 1);
  assert.deepEqual(reads(result.calls), [
    "opts-read", "novice-read", "read-check", "blind-read", "read-check",
    "evidence-collect", "evidence-read", "evidence-read", "evidence-verify",
  ]);
  for (const step of ["opts-read", "novice-read", "blind-read"]) {
    for (const prompt of result.prompts[step]) assert.doesNotMatch(prompt, /questions\.json[^;]*data\/|data\/demo|tools\/next100/);
  }
  assert.ok(Object.values(result.models).every(Boolean), "every agent names its model");
  assert.match(result.prompts.integrate[0], /audits\/evidence\/.*audits\/difficulty\//);
});

test("an objection is fixed and re-read, a third one defers the exam", async () => {
  const result = await scenario({ objections: 1, parts: 1 });
  assert.equal(result.ready.length, 1);
  assert.deepEqual(reads(result.calls), [
    "opts-read", "novice-read", "read-check",
    "evidence-collect", "evidence-read", "evidence-fix", ...REREAD,
    "evidence-collect", "evidence-read", "evidence-verify",
  ]);
  const wording = await scenario({ objections: 1, parts: 1, fixed: 0 }); // explanation only
  assert.equal(wording.calls.filter(c => c === "opts-read").length, 1);
  assert.equal(wording.calls.filter(c => c === "evidence-read").length, 2);
  const blocked = await scenario({ objections: 3, parts: 1 });
  assert.equal(blocked.failed.length, 1);
  assert.ok(!blocked.calls.includes("integrate"));
});

test("novice giveaways and leftover form cues must be rewritten and read again", async () => {
  const give = { giveaways: [{ id: "D-1", verdict: "giveaway", rule: "Only one choice fits" }] };
  for (const found of [give, { cues: ["D-1"] }]) {
    const result = await scenario({ ids: ["demo"], checks: [{}, found] });
    assert.equal(result.ready.length, 1);
    assert.deepEqual(reads(result.calls).slice(5, 10), ["read-fix", ...REREAD]);
    assert.equal((await scenario({ ids: ["demo"], checks: [{}, found], fixed: 0 })).ready.length, 0);
    const never = await scenario({ ids: ["demo"], checks: [{}, ...Array(7).fill(found)] });
    assert.equal(never.ready.length, 0);
    assert.equal(never.calls.filter(c => c === "read-fix").length, 3);
    assert.equal(never.calls.filter(c => c === "read-replace").length, 3);
  }
  // The source can settle a blind disagreement in the key's favour. Nothing changes then.
  assert.equal((await scenario({ ids: ["demo"], checks: [{}, { disagreements: ["D-1"] }], fixed: 0 })).ready.length, 1);
});

test("a few questions left after the fix rounds are replaced and read again, more than that defers", async () => {
  const left = n => ({ giveaways: Array.from({ length: n }, (_, i) => ({ id: `D-${i + 1}`, verdict: "giveaway", rule: "x" })) });
  const few = await scenario({ ids: ["demo"], fixed: 4, checks: [{}, left(9), left(6), left(5), left(4)] });
  assert.equal(few.ready.length, 1);
  assert.equal(few.calls.filter(c => c === "read-replace").length, 1);
  assert.deepEqual(reads(few.calls).slice(-9, -4), ["read-replace", ...REREAD]);
  assert.match(few.prompts["read-replace"][0], /D-1.*D-4/);
  const short = await scenario({ ids: ["demo"], fixed: 3, checks: [{}, left(9), left(6), left(5), left(4)] });
  assert.equal(short.ready.length, 0, "every question left must be replaced");
  const many = await scenario({ ids: ["demo"], fixed: 5, checks: [{}, left(9), left(9), left(9), left(5)] });
  assert.equal(many.ready.length, 0);
  assert.ok(!many.calls.includes("read-replace"));
});

test("the options-only fix settles the novice giveaways of the same round", async () => {
  const weak = { pass: false, verdict: "FAIL", cues: ["D-1"], giveaways: [{ id: "D-7", verdict: "giveaway", rule: "x" }] };
  const run = await scenario({ ids: ["demo"], checks: [weak, {}] });
  assert.equal(run.ready.length, 1);
  assert.match(run.prompts["opts-fix"][0], /D-7/);
  assert.ok(!run.calls.includes("read-fix"));
});

test("a bank far off its source is deferred before anyone fixes it, an unfinished read is run once more", async () => {
  const off = await scenario({ ids: ["demo"], checks: [{}, { agreement: 0.8, disagreements: ["D-1"] }] });
  assert.equal(off.ready.length, 0);
  assert.ok(!off.calls.includes("read-fix"));
  const half = { complete: false };
  assert.equal((await scenario({ ids: ["demo"], checks: [half] })).ready.length, 1);
  assert.equal((await scenario({ ids: ["demo"], checks: [half, half] })).ready.length, 0);
});

test("a reader saves by item id, checks its file, and only an unfinished reader runs again", async () => {
  const run = await scenario({ ids: ["demo"], checks: [{}, { complete: false, missing: { blind: 200 } }] });
  assert.equal(run.ready.length, 1);
  assert.equal(run.calls.filter(c => c === "blind-read").length, 2);
  assert.equal(run.calls.filter(c => c === "novice-read").length, 1);
  for (const step of ["opts-read", "opts-scout", "sample-read", "novice-read", "blind-read"]) {
    for (const prompt of run.prompts[step]) assert.match(prompt, /review\.py answered \S+\.json \S+\.json .*until it prints COMPLETE/, step);
  }
});

test("a resumed exam gates only its new facts, keeps its questions and skips no later gate", async () => {
  const fresh = await scenario({ ids: ["demo"], added: "F201" });
  assert.match(fresh.prompts["fact-gate"][0], /Read every fact/);
  const one = await scenario({ ids: ["demo"], resume: ["demo"], added: "F201, F202" });
  assert.match(one.prompts["fact-gate"][0], /Read ONLY these fact ids: \["F201","F202"\]/);
  assert.match(one.prompts.write[0], /keep them/);
  const none = await scenario({ ids: ["demo"], resume: ["demo"] });
  assert.ok(!none.calls.includes("fact-gate"));
  const ready = await scenario({ ids: ["demo"], resume: ["demo"], factsReady: ["demo"] });
  assert.ok(!ready.calls.includes("research"));
  assert.ok((await scenario({ ids: ["demo"], factsReady: ["demo"] })).calls.includes("research"));
  for (const r of [one, none, ready]) {
    assert.equal(r.ready.length, 1);
    assert.deepEqual(reads(r.calls), reads(fresh.calls));
  }
});

test("new, resumed and prebuilt exams must check current sources before reuse", async () => {
  const resume = { ids: ["demo"], resume: ["demo"], factsReady: ["demo"] };
  for (const [args, step] of [[{ ids: ["demo"] }, "research"], [resume, "source-refresh"], [{}, "packets"]]) {
    const result = await scenario(args);
    assert.match(result.prompts[step][0], /check_sources\.py demo --new/);
    assert.match(result.prompts[step][0], /source-review/);
    assert.match(result.prompts["evidence-read"][0], /effective dates/);
    const blocked = await scenario({ ...args, absent: step });
    assert.equal(blocked.failed.length, 1);
    assert.ok(!blocked.calls.includes("write"));
    assert.ok(!blocked.calls.includes("integrate"));
  }
  const changed = await scenario({ ...resume, added: "F027" });
  assert.match(changed.prompts["fact-gate"][0], /F027/);
});

test("two scouts look for giveaways in every options-only round, the pass comes from the scored read", async () => {
  const found = { pass: false, verdict: "FAIL", cues: ["D-1"] };
  const run = await scenario({ ids: ["demo"], checks: [found, {}] });
  assert.equal(run.ready.length, 1);
  assert.equal(run.calls.filter(c => c === "opts-scout").length, 4);
  assert.ok(run.prompts["read-check"].every(p => !/--reads [^ ]*scout/.test(p)));
  const stuck = await scenario({ ids: ["demo"], checks: [found, found, found] });
  assert.match(stuck.failed[0].notes, /after 3 rounds: FAIL; confirmed giveaways to rewrite: D-1/);
});

test("a weak sample stops the exam before the bank is written", async () => {
  const weak = { pass: false, verdict: "10 of 40", cues: ["D-1"] };
  const off = await scenario({ ids: ["demo"], samples: [weak, weak] });
  assert.equal(off.ready.length, 0);
  assert.ok(!off.calls.includes("write"));
  assert.match(off.failed[0].notes, /sample still failing after 2 rounds: 10 of 40; D-1/);
  const fixed = await scenario({ ids: ["demo"], samples: [weak, {}] });
  assert.equal(fixed.ready.length, 1);
  assert.equal(fixed.calls.filter(c => c === "sample-read").length, 6);
  assert.match(fixed.prompts.write[0], /already hold the sample/);
  assert.ok(!(await scenario({ ids: ["demo"], resume: ["demo"] })).calls.includes("sample-write"));
});
