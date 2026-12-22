require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { LANDING_RESUME_KEY, LANDING_RESUME_SCRIPT, syncLandingResume } = require("../lib/landingResume.ts");
const { examTestIds, getExamById, getExamVariant } = require("../lib/exams.ts");

function beforePaint(storage, exam) {
  const attributes = new Map();
  const marker = { dataset: { exam }, setAttribute: (key, value) => attributes.set(key, value) };
  const document = { currentScript: marker };
  new Function("localStorage", "document", LANDING_RESUME_SCRIPT)(storage, document);
  return { resume: attributes.has("data-resume") };
}

test("each landing reads only its small local hint and leaves fresh visitors on the Start layout", () => {
  const saved = { getItem(key) { assert.equal(key, LANDING_RESUME_KEY); return '["phlto","crcst"]'; } };
  for (const id of ["phlto", "crcst"]) assert.deepEqual(beforePaint(saved, id), { resume: true });
  assert.deepEqual(beforePaint(saved, "rbt"), { resume: false });
  for (const data of [null, "bad JSON", "{}", "[]"]) {
    assert.deepEqual(beforePaint({ getItem: () => data }, "phlto"), { resume: false });
  }
  assert.deepEqual(beforePaint({ getItem() { throw Error("blocked"); } }, "rbt"), { resume: false });
});

test("local progress updates, account changes and resets maintain the hint for the right exam family", (t) => {
  const values = new Map();
  const storage = { getItem: (key) => values.get(key) ?? null, setItem: (key, v) => values.set(key, v), removeItem: (key) => values.delete(key) };
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: storage });
  t.after(() => original ? Object.defineProperty(globalThis, "localStorage", original) : delete globalThis.localStorage);
  const fresh = { isGuest: false, userId: null, loadedUid: null, startedExams: [], currentTests: {}, testAttempts: [], trainingSets: {} };
  syncLandingResume(fresh);
  assert.equal(values.size, 0);
  const guest = { ...fresh, isGuest: true, startedExams: ["crcst"] };
  syncLandingResume(guest, fresh);
  assert.equal(beforePaint(storage, "crcst").resume, true);
  const legacy = { ...fresh, isGuest: false, userId: "local-test-user", loadedUid: "local-test-user",
    currentTests: { [examTestIds(getExamById("phlto"))[0]]: {} },
    testAttempts: [{ testNumber: examTestIds(getExamById("rbt"))[0] }],
    trainingSets: {
      [getExamVariant("pnc", "CA").trainingSets[0].id]: { masteredIds: ["q"] },
      [getExamById("crcst").trainingSets[0].id]: { masteredIds: [] },
    },
  };
  syncLandingResume(legacy, guest);
  assert.deepEqual(JSON.parse(storage.getItem(LANDING_RESUME_KEY)).sort(), ["phlto", "pnc", "rbt"].sort());
  const reset = { ...legacy, startedExams: [], testAttempts: [] };
  syncLandingResume(reset, legacy);
  assert.equal(beforePaint(storage, "rbt").resume, false);
  syncLandingResume(fresh, reset);
  assert.equal(values.size, 0);
});

test("the DMV landing marks returning DMV visitors before paint and leaves everyone else on the card", () => {
  const { DMV_RESUME_SCRIPT } = require("../lib/landingResume.ts");
  const run = (state) => {
    const attributes = new Map();
    const marker = { dataset: {}, setAttribute: (key, value) => attributes.set(key, value) };
    const storage = { getItem(key) { assert.equal(key, "driving-test-storage"); return state === undefined ? null : JSON.stringify({ state, version: 1 }); } };
    new Function("localStorage", "document", DMV_RESUME_SCRIPT)(storage, { currentScript: marker });
    return attributes.has("data-resume");
  };
  assert.equal(run({ isGuest: true, startedExams: ["dmv"], selectedState: null }), true);
  assert.equal(run({ isGuest: false, userId: "u1", startedExams: [], selectedState: "CA" }), true);
  assert.equal(run({ isGuest: true, startedExams: ["cdl"], selectedState: null }), false, "another exam only");
  assert.equal(run({ isGuest: false, userId: null, startedExams: ["dmv"], selectedState: "CA" }), false, "no session");
  assert.equal(run(undefined), false);
});

test("the DMV hero reuses the pre-paint resume mark and never switches the visitor's language", () => {
  const fs = require("node:fs");
  const hero = fs.readFileSync(require("node:path").join(__dirname, "../components/HomeHero.tsx"), "utf8");
  assert.match(hero, /__html: DMV_RESUME_SCRIPT/);
  assert.match(hero, /data-try-first=""/);
  assert.match(hero, /className="landing-try-start/);
  assert.match(hero, /switchLanguage=\{false\}/);
  const card = fs.readFileSync(require("node:path").join(__dirname, "../components/exam/LandingTryQuestion.tsx"), "utf8");
  assert.match(card, /switchLanguage && selectLandingLanguage\(q\.examId, lang\)/);
  const context = fs.readFileSync(require("node:path").join(__dirname, "../contexts/LanguageContext.tsx"), "utf8");
  assert.match(context, /!mounted && pathname && isDmvLandingPath\(pathname\) \? "en"/, "DMV landings render English until mount, like the server");
});
