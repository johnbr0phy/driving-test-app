require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { renderToStaticMarkup } = require("react-dom/server");
const { allTestsReviewed, checkedText, practiceReviews, reviewAudit } = require("../lib/practiceReviewBuild");
const reviews = require("../lib/practiceReviews.json");
const { EXAMS_V2 } = require("../lib/v2/registry");
const { stateLandingPath } = require("../lib/stateLandings");
const { states } = require("../data/states");
const { getExamById } = require("../lib/exams");
const { HELD_FROM_INDEX } = require("../lib/indexHold");
const { execFileSync } = require("node:child_process");
global.React = require("react");

test("every label matches the owner audit, landing and reviewed content", () => {
  const audit = JSON.parse(execFileSync("python3", ["-c", `import csv,json
with open('audits/exam-changes/2027-review.csv') as f:
 print(json.dumps({r['exam']:r for r in csv.DictReader(f)}))`]));
  const labels = JSON.parse(practiceReviews());
  for (const row of reviews) {
    const { exam, lang, outcome, source, effective, path, checkedFiles } = row;
    assert.equal(audit[exam].review, outcome === "verified repair" ? "confirmed changed" : outcome);
    assert.equal(audit[exam].source_or_lead, source);
    assert.equal(audit[exam].effective, effective);
    const status = labels[exam + ":" + lang];
    // Editing content retires the label until the next review, without blocking corrections.
    if (!status) continue;
    assert.equal(status, outcome === "verified repair" ? "updated" : "reviewed");
    assert.ok(Object.keys(checkedFiles).some(file => file.startsWith("data/")));
    if (exam.startsWith("dmv-")) {
      const state = states.find(s => s.code.toLowerCase() === exam.slice(4));
      assert.equal(path, "/" + state.slug + "-dmv-practice-test");
    } else {
      const config = getExamById(exam) ?? EXAMS_V2.find(e => e.id === exam);
      assert.equal(path, config.variantOf ? stateLandingPath(config) : config.landingPath);
    }
  }
});

test("a date or a notice alone cannot grant a label", () => {
  const row = reviews[0];
  for (const change of [
    { outcome: "unknown" }, { outcome: "source blocked" }, { outcome: "confirmed changed" },
    { outcome: "verified repair" }, { checkedFiles: {} }, { path: HELD_FROM_INDEX[0] ?? "" },
    { checkedFiles: { ...row.checkedFiles, ["data/" + row.exam + "-questions.json"]: "stale" } },
  ]) assert.equal(practiceReviews([{ ...row, ...change }]), "{}");
});

test("a label on a shared file covers only that exam's own entry", () => {
  const entry = checkedText("lib/examFacts.ts#ukcar");
  assert.match(entry, /^\n {2}ukcar: \{/);
  assert.equal(entry.match(/\n {2}\w+: \{/g).length, 1, "stops before the next exam");
  assert.equal(checkedText("lib/examFacts.ts#nosuchexam"), undefined);
  assert.equal(reviews.filter((r) => "lib/examFacts.ts" in r.checkedFiles).length, 0, "use lib/examFacts.ts#<exam>");
  const sha = (text) => require("node:crypto").createHash("sha256").update(text).digest("hex");
  const row = reviews.find((r) => r.exam === "ukcar");
  const files = { "package.json": sha(checkedText("package.json")), "lib/examFacts.ts#ukcar": sha(entry) };
  assert.notEqual(practiceReviews([{ ...row, checkedFiles: files }]), "{}");
  assert.equal(practiceReviews([{ ...row, checkedFiles: { ...files, "lib/examFacts.ts#ukcar": "stale" } }]), "{}");
});

test("translated and state reviews do not inherit the English or family label", () => {
  process.env.PRACTICE_REVIEWS_2027 = JSON.stringify({
    ...JSON.parse(practiceReviews()), "sat:en": undefined, "sat:es": "updated", "insurance-fl:fr": "reviewed",
  });
  const { PracticeReview } = require("../components/exam/PracticeReview");
  const show = (examId, lang) => renderToStaticMarkup(React.createElement(PracticeReview, { examId, lang }));
  assert.match(show("flhealth", "en"), /Reviewed for 2027/);
  assert.equal(show("flhealth", "es"), "");
  assert.equal(show("sat", "en"), "");
  assert.match(show("sat", "es"), /Actualizado para 2027/);
  assert.equal(show("insurance", "fr"), "");
  assert.match(show("insurance-fl", "fr"), /Vérifié pour 2027/);
});

test("the homepage line waits until every exam is settled", () => {
  const ok = { exam: "a", review: "verified unchanged" };
  const blocked = { exam: "b", review: "source blocked" };
  const changed = { exam: "c", review: "confirmed changed" };
  assert.equal(allTestsReviewed([], []), false);
  assert.equal(allTestsReviewed([ok, blocked], []), true);
  assert.equal(allTestsReviewed([ok, changed], []), false, "a change still to fix");
  assert.equal(allTestsReviewed([ok, changed], [{ exam: "c" }]), true, "a change fixed and recorded");
  assert.equal(allTestsReviewed([ok, { exam: "d", review: "" }], []), false, "an exam nobody has read");
});

test("the audit sheet is read whole, one row per exam", () => {
  const rows = reviewAudit();
  const python = JSON.parse(execFileSync("python3", ["-c", `import csv,json
print(json.dumps(list(csv.DictReader(open('audits/exam-changes/2027-review.csv')))))`], { maxBuffer: 1 << 26 }));
  assert.deepEqual(rows, python);
  assert.equal(new Set(rows.map((row) => row.exam)).size, rows.length);
});

test("the 2027 pill's classes live in a folder Tailwind scans", () => {
  const { content } = require("../tailwind.config.ts").default;
  const file = "components/reviewPill.ts";
  assert.ok(require("node:fs").existsSync(file));
  assert.ok(content.some((glob) => glob.startsWith(`./${file.split("/")[0]}/`)));
});
