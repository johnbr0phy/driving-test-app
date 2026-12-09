// Year-end review (lib/yearReview.ts, scripts/year-review.ts): when it runs, what
// it screens, and how a model's answer becomes dated events for the exam upkeep.
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert");
const { readFileSync } = require("node:fs");
const {
  inYearEnd,
  seasonOf,
  examsToScreen,
  parseScreen,
  eventsFrom,
  volatileFirst,
  pageText,
  screenInstructions,
  YEAR_REVIEW_MAX_ATTEMPTS,
} = require("../lib/yearReview.ts");

test("the season runs November to January and looks at the coming year", () => {
  assert.equal(inYearEnd(new Date("2026-11-02T06:00:00Z")), true);
  assert.equal(inYearEnd(new Date("2027-01-31T06:00:00Z")), true);
  assert.equal(inYearEnd(new Date("2027-02-01T06:00:00Z")), false);
  assert.equal(inYearEnd(new Date("2027-10-31T06:00:00Z")), false);
  assert.equal(seasonOf(new Date("2026-12-09T00:00:00Z")), 2027);
  assert.equal(seasonOf(new Date("2027-01-15T00:00:00Z")), 2027);
});

test("it runs on the subscription, not API credits, and Claude Code edits nothing but results", () => {
  const wf = readFileSync(".github/workflows/year-review.yml", "utf-8");
  assert.match(wf, /claude_code_oauth_token: \$\{\{ secrets\.CLAUDE_CODE_OAUTH_TOKEN \}\}/);
  assert.doesNotMatch(wf, /ANTHROPIC_API_KEY:|OPENAI_API_KEY:|api-budget\.ts/);
  assert.match(wf, /--disallowedTools "[^"]*Edit,Bash"/);
  const script = readFileSync("scripts/year-review.ts", "utf-8");
  assert.doesNotMatch(script, /AiSession|api\.anthropic\.com/);
  const text = screenInstructions("2026-12-09", 2027, "/tmp/x");
  assert.match(text, /Only official sources count/);
  assert.match(text, /Edit no other file/);
});

test("each exam is screened once a season, and gives up after repeated failures", () => {
  const file = { season: 2027, exams: { a: { verdict: "no_change" } }, attempts: { b: YEAR_REVIEW_MAX_ATTEMPTS, c: 1 } };
  assert.deepEqual(examsToScreen(["a", "b", "c", "d", "e"], file, 2), ["c", "d"]);
});

test("a reply is parsed from bare or fenced JSON and bad changes are dropped", () => {
  const reply = 'Here:\n```json\n{"verdict":"change","summary":"New outline.","changes":[' +
    '{"date":"2027-01-01","kind":"outline","what":"New outline","action":"Update sets","source":"https://exam.org/outline"},' +
    '{"date":"soon","kind":"outline","what":"x","action":"y","source":"https://exam.org"},' +
    '{"date":"2027-01-01","kind":"rumour","what":"x","action":"y","source":"https://exam.org"},' +
    '{"date":"2027-01-01","kind":"law","what":"x","action":"y","source":"http://not-https.org"}],' +
    '"questions":[{"id":"Q-1","why":"old fee"}]}\n```';
  const r = parseScreen(reply);
  assert.equal(r.verdict, "change");
  assert.equal(r.changes.length, 1);
  assert.deepEqual(r.questions, [{ id: "Q-1", why: "old fee" }]);
  assert.equal(parseScreen('{"verdict":"no_change","summary":"ok"}').verdict, "no_change");
  assert.equal(parseScreen("no json here"), null);
  assert.equal(parseScreen('{"verdict":"maybe"}'), null);
  // "change" with nothing usable is not a change.
  assert.equal(parseScreen('{"verdict":"change","changes":[],"questions":[]}').verdict, "unsure");
});

test("changes become events once, flagged questions ride along or become one review", () => {
  const bank = new Set(["Q-1", "Q-2"]);
  const existing = [{ exam: "x", date: "2027-01-01", kind: "law", what: "", action: "", source: "https://a" }];
  const result = {
    verdict: "change",
    summary: "",
    changes: [
      { date: "2027-01-01", kind: "law", what: "Already filed", action: "a", source: "https://gov/law" },
      { date: "2027-02-01", kind: "notice", what: "Fee rises", action: "Update fee", source: "https://gov/fee" },
    ],
    questions: [{ id: "Q-1", why: "old fee" }, { id: "NOT-IN-BANK", why: "" }],
  };
  const events = eventsFrom("x", 2027, result, existing, "2026-12-09", bank, "https://fallback");
  assert.equal(events.length, 1);
  assert.equal(events[0].date, "2027-02-01");
  assert.match(events[0].what, /year-end review 2027/);
  assert.match(events[0].action, /Q-1 \(old fee\)/);
  assert.doesNotMatch(events[0].action, /NOT-IN-BANK/);

  const onlyQuestions = { verdict: "change", summary: "", changes: [], questions: [{ id: "Q-2", why: "2026 limit" }] };
  const review = eventsFrom("x", 2027, onlyQuestions, [], "2026-12-09", bank, "https://fallback");
  assert.equal(review.length, 1);
  assert.equal(review[0].kind, "review");
  assert.equal(review[0].date, "2026-12-09");
  assert.equal(review[0].source, "https://fallback");
  // A flagged question's own official source is used when the exam has none on file.
  const withSource = { ...onlyQuestions, questions: [{ id: "Q-2", why: "x", source: "https://gov/rule" }] };
  assert.equal(eventsFrom("x", 2027, withSource, [], "2026-12-09", bank, undefined)[0].source, "https://gov/rule");
  // No official source to point at: nothing filed.
  assert.equal(eventsFrom("x", 2027, onlyQuestions, [], "2026-12-09", bank, undefined).length, 0);
  assert.equal(eventsFrom("x", 2027, { verdict: "no_change", summary: "", changes: [], questions: [] }, [], "2026-12-09", bank, "https://f").length, 0);
});

test("questions with dates and money are shown before plain arithmetic", () => {
  const q = (stem) => ({ stem, options: ["a", "b"], explanation: "" });
  const picked = volatileFirst([q("What is 20% of 50?"), q("The fee in 2026 is $50."), q("Name the capital.")], 5);
  assert.deepEqual(picked.map((x) => x.stem), ["The fee in 2026 is $50.", "What is 20% of 50?"]);
});

test("pages are read as plain text", () => {
  assert.equal(pageText("<html><script>x()</script><p>Fee &amp; rules</p><p>From 2027</p></html>"), "Fee & rules\nFrom 2027");
});

test("the workflow only runs in season and the upkeep takes dated changes before reviews", () => {
  const wf = readFileSync(".github/workflows/year-review.yml", "utf-8");
  assert.match(wf, /cron: "29 6 \* 11,12,1 1,3,5"/);
  assert.match(wf, /lib\/examFreshness\.json/);
  const upkeep = readFileSync("scripts/exam-upkeep.ts", "utf-8");
  assert.match(upkeep, /a\.kind === "review"/);
});
