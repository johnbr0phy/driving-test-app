// Exam change scan (lib/examChanges.ts, scripts/exam-changes.ts, the /scan-changes
// skill): what counts as a recorded change, and the season it belongs to.
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert");
const { readFileSync } = require("node:fs");
const { seasonOf, unscanned, readScan, changeReport, pageText } = require("../lib/examChanges.ts");

test("from July the scan looks at next year", () => {
  assert.equal(seasonOf(new Date("2026-12-09T00:00:00Z")), 2027);
  assert.equal(seasonOf(new Date("2027-01-15T00:00:00Z")), 2027);
  assert.equal(seasonOf(new Date("2027-07-01T00:00:00Z")), 2028);
});

test("each exam is scanned once a season", () => {
  const db = { season: 2027, updated: "", exams: { a: {} } };
  assert.deepEqual(unscanned(["a", "b", "c", "d"], db, 2), ["b", "c"]);
});

test("a change needs a date, a known kind, text and an official https source", () => {
  const scan = readScan(
    {
      verdict: "change",
      summary: "New outline from January.",
      checked: ["https://exam.org/outline", "not a url"],
      changes: [
        { date: "2027-03-01", kind: "fee", what: "Fee rises", affects: "Fees row", source: "https://exam.org/fees", confidence: "medium", confirmed: true },
        { date: "2027-01-01", kind: "outline", what: "New outline", affects: "All domains", source: "https://exam.org/outline" },
        { date: "soon", kind: "outline", what: "x", source: "https://exam.org" },
        { date: "2027-01-01", kind: "rumour", what: "x", source: "https://exam.org" },
        { date: "2027-01-01", kind: "law", what: "x", source: "http://exam.org" },
      ],
    },
    "2026-12-09",
  );
  assert.equal(scan.verdict, "change");
  assert.deepEqual(scan.changes.map((c) => c.kind), ["outline", "fee"]);
  assert.equal(scan.changes[0].confidence, "high");
  assert.equal(scan.changes[1].confirmed, true);
  assert.deepEqual(scan.checked, ["https://exam.org/outline"]);
  assert.equal(scan.scannedAt, "2026-12-09");
  assert.equal(readScan({ verdict: "change", changes: [] }, "2026-12-09").verdict, "unclear");
  assert.equal(readScan({ verdict: "maybe" }, "2026-12-09"), null);
  assert.equal(readScan(null, "2026-12-09"), null);
});

test("the report lists every change by date", () => {
  const db = {
    season: 2027,
    updated: "2026-12-09",
    exams: {
      b: { verdict: "change", summary: "", checked: [], changes: [{ date: "2027-02-01", kind: "fee", what: "Fee | up", affects: "", source: "https://b", confidence: "high", confirmed: true }] },
      a: { verdict: "change", summary: "", checked: [], changes: [{ date: "2027-01-01", kind: "law", what: "New law", affects: "", source: "https://a", confidence: "medium" }] },
      c: { verdict: "unclear", summary: "No page.", checked: [], changes: [] },
    },
  };
  const md = changeReport(db, 10, { a: "Exam A" });
  assert.match(md, /3 of 10 exams scanned: 2 with changes \(2 changes\), 0 with none announced, 1 unclear/);
  assert.ok(md.indexOf("Exam A (a)") < md.indexOf("| b |"));
  assert.match(md, /Fee \/ up/);
  assert.match(md, /high, confirmed/);
  assert.match(md, /- \*\*c\*\*: No page\./);
});

test("pages are read as plain text", () => {
  assert.equal(pageText("<html><script>x()</script><p>Fee &amp; rules</p><p>From 2027</p></html>"), "Fee & rules\nFrom 2027");
  assert.equal(pageText("<p>Driver&#039;s &#x2014; Handbook &times;</p>"), "Driver's \u2014 Handbook ×");
  // Decoded once: an escaped entity stays as its text.
  assert.equal(pageText("<p>&amp;lt;b&amp;gt; &amp;amp; &bogus;</p>"), "&lt;b&gt; &amp; &bogus;");
});

test("the scan runs on the subscription and edits nothing but its results", () => {
  const script = readFileSync("scripts/exam-changes.ts", "utf-8");
  assert.doesNotMatch(script, /AiSession|api\.anthropic\.com|ANTHROPIC_API_KEY/);
  const wf = readFileSync(".claude/workflows/scan-exam-changes.js", "utf-8");
  assert.match(wf, /do not edit any repository file/);
  assert.match(wf, /at most 60 exams a run/);
});
