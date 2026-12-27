require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { renderToStaticMarkup } = require("react-dom/server");
const { UkFirstAidNotice } = require("../components/exam/UkFirstAidNotice");
const show = props => renderToStaticMarkup(UkFirstAidNotice(props));

test("UK first aid notices match affected explanations and their own landing only", () => {
  for (const [bank, id, detail] of [
    ["uk-car-theory", "UKCAR-EMG-019", /both thumbs/],
    ["uk-lgv-theory", "UKLGV-INC-014", /breathing normally.*trauma.*Gasping/],
    ["uk-pcv-theory", "UKPCV-INC-007", /no correct option.*circulation/],
    ["uk-pcv-theory", "UKPCV-INC-008", /at least 20 minutes/],
    ["uk-pcv-theory", "UKPCV-INC-010", /breathing normally.*trauma.*Gasping/],
    ["emergency-first-aid-at-work", "UKEFAW-ASS-024", /breathing normally.*trauma.*Gasping/],
    ["uk-pcv-theory", "UKPCV-INC-017", /Never give abdominal thrusts to an infant/],
    ["first-aid-at-work", "UKFAW-RES-007", /trained in paediatric basic life support.*15.*30/],
  ]) {
    const question = require("../data/" + bank + "-questions.json").find(q => q.questionId === id);
    assert.ok(question);
    const html = show({ question });
    assert.match(html, detail);
    assert.match(html, /href="https:\/\/www\.(gov\.uk|resus\.org\.uk)\//);
    assert.match(show({ examId: id.split("-")[0].toLowerCase() }), detail);
    assert.match(show({ question, spoken: true }), detail);
    assert.equal(show({ question: { ...question, explanation: "Revised" } }), "");
    assert.equal(show({ question: { ...question, questionId: "OTHER" } }), "");
  }
  assert.equal(show({ examId: "ukmoto" }), "");
  assert.equal(show({ examId: "ukadi" }), "");
  assert.doesNotMatch(show({ examId: "ukcar" }), /DR ABC|cooling time/);
});

test("the six open UK first aid reviews monitor their clinical sources", () => {
  const { events } = require("../lib/examFreshness.json");
  const sources = require("../lib/examSources.json");
  for (const id of ["ukcar", "ukmoto", "uklgv", "ukpcv", "ukfaw", "ukefaw"]) {
    const review = events.find(e => e.exam === id && e.date === "2026-12-27" && e.kind === "review");
    assert.ok(review, id);
    assert.equal(review.done, undefined);
    const urls = [review.source, ...review.additionalSources];
    assert.ok(urls.some(url => url.startsWith("https://www.resus.org.uk/")), id);
    for (const url of urls) assert.ok(sources[id].includes(url), url);
  }
});
