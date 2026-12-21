const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");

const source = name => readFileSync(name, "utf8");

test("KPP01 car mocks stay distinct from the combined exam across learner surfaces", () => {
  const page = source("app/malaysia-kpp01-practice-test/page.tsx");
  const dashboard = source("lib/exams.ts").split("const mykpp: ExamConfig = {")[1].split("\n};")[0];
  const catalog = source("lib/testCatalog.ts").match(/mykpp: "([^"]+)"/)[1];
  const hero = page.match(/subtitle="([^"]+)"/)[1];
  const facts = source("lib/examFacts.ts").split("  mykpp: {")[1].split("\n  },")[0];

  for (const text of [hero, page, dashboard, catalog, facts]) {
    assert.match(text, /car/i);
    assert.match(text, /50/);
    assert.match(text, /42/);
    assert.match(text, /70/);
    assert.match(text, /KPP Gabungan/);
    assert.doesNotMatch(text, /real[- ]length|like the real KPP01|every part of the KPP01 syllabus/i);
  }
  for (const text of [facts, page]) {
    assert.match(text, /56/);
    assert.match(text, /75 minutes/);
    assert.match(text, /www\.jpj\.gov\.my\//);
  }
  assert.match(dashboard, /questionsPerTest: 50,/);
  assert.match(dashboard, /passPct: 84,/);
});
