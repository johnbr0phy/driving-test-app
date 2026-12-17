const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");

// The saved workflow runs in an async host with an agent scheduler. Stub that
// boundary and keep the real decisions, including the prebuilt path.
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const run = new AsyncFunction("args", "phase", "log", "agent", "pipeline", "parallel",
  readFileSync(".claude/workflows/fast-build-tests.js", "utf8").replace(/^export /, ""));

async function scenario({ absent, partial, objections = 0 } = {}) {
  const calls = [];
  const result = await run({ branch: "trial", prebuilt: ["demo"] }, () => {}, () => {},
    async (_, { label }) => {
      const step = label.split(":")[0];
      calls.push(step);
      if (absent === step) return null;
      const ok = { id: "demo", status: "ok" };
      if (step === "evidence-collect") return { ...ok, notes: "/tmp/fastbuild/evidence.Z19/packet.json" };
      if (step === "evidence-read" && objections-- > 0) return { ...ok, status: "failed", reason: "Two keys" };
      if (step === "evidence-fix") return { ...ok, changed: 1, notes: "data/demo-questions.json" };
      if (step === "opts-score") return { complete: true, pass: true };
      if (step === "blind-score") return { complete: true, agreement: 1, disagreements: [] };
      if (step === "evidence-verify") return { ...ok, notes: partial || "200/200 verified, 0 missing, 0 blocked" };
      return ok;
    },
    async () => [], async jobs => Promise.all(jobs.map(job => job())));
  return { calls, ...result };
}

test("even prebuilt exams need the collector, reader and whole-bank verdict", async () => {
  for (const absent of ["evidence-collect", "evidence-read", "evidence-verify"]) {
    const outcome = await scenario({ absent });
    assert.equal(outcome.failed.length, 1);
    assert.ok(!outcome.calls.includes("integrate"));
  }
  for (const partial of ["0/0 verified, 0 missing, 0 blocked", "199/200 verified, 1 missing, 0 blocked"]) {
    assert.equal((await scenario({ partial })).ready.length, 0);
  }
  assert.equal((await scenario()).ready.length, 1);
});

test("one replacement triggers new reviews, a second objection defers the exam", async () => {
  const result = await scenario({ objections: 1 });
  assert.equal(result.ready.length, 1);
  assert.deepEqual(result.calls.filter(c => /^(evidence|blind-score|opts-score)/.test(c)), [
    "evidence-collect", "evidence-read", "evidence-fix", "opts-score", "blind-score",
    "evidence-collect", "evidence-read", "evidence-verify",
  ]);
  const blocked = await scenario({ objections: 2 });
  assert.equal(blocked.failed.length, 1);
  assert.ok(!blocked.calls.includes("integrate"));
});
