require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const Module = require("node:module");
const React = global.React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

let open = false;
const realLoad = Module._load;
let TestLanguageSettings, TestSettingsLine, TestLanguageChoice;
try {
  Module._load = function(id, parent, main) {
    if (id === "@/contexts/LanguageContext") {
      return { useTranslation: () => ({ t: key => key === "common.change" ? "Change" : "Questions in" }) };
    }
    if (id === "react") return { ...React, useState: () => [open, next => { open = next; }] };
    return realLoad.call(this, id, parent, main);
  };
  ({ TestLanguageSettings, TestSettingsLine, TestLanguageChoice } = require("../components/TestLanguageChoice.tsx"));
} finally {
  Module._load = realLoad;
}

const props = { offered: ["en", "es"], value: "en", onChange() {} };
const render = (extra = {}) => renderToStaticMarkup(React.createElement(TestLanguageSettings, { ...props, ...extra }));

function nodes(element) {
  if (!React.isValidElement(element)) return [];
  return [element, ...React.Children.toArray(element.props.children).flatMap(nodes)];
}

test("a fresh dashboard and a returning dashboard use one compact summary", () => {
  open = false;
  const first = render({ state: "Maryland", children: React.createElement("select", { "aria-label": "State" }) });
  assert.match(first, /Maryland · .*English/);
  assert.match(first, /aria-expanded="false"/);
  assert.match(first, /Change/);
  assert.doesNotMatch(first, /Español|<select|aria-pressed/);
  const returning = render({ state: "Maryland", value: "es" });
  assert.match(returning, /Maryland · .*Español/);
  assert.match(returning, /aria-expanded="false"/);
  assert.match(render(), /English/);
  assert.equal(render({ offered: ["en"] }), "");
});

test("Change expands inline and only offered languages appear with a current check", () => {
  open = true;
  const expanded = render({ offered: ["en", "es", "zh"], value: "es", state: "Maryland", children: React.createElement("select", { "aria-label": "State" }) });
  assert.match(expanded, /aria-expanded="true"/);
  assert.match(expanded, /<select.*State/);
  assert.match(expanded, /aria-pressed="true" lang="es"/);
  assert.equal((expanded.match(/aria-pressed="true"/g) ?? []).length, 1);
  assert.equal((expanded.match(/aria-pressed="false"/g) ?? []).length, 2);
  assert.doesNotMatch(expanded, /Français|role="dialog"/);
  assert.match(expanded, /lucide-check/);
});

test("language buttons call only the existing language setter", () => {
  let picked;
  const choices = TestLanguageChoice({ ...props, onChange: lang => { picked = lang; } });
  const options = nodes(choices).filter(node => node.type === "button");
  assert.equal(options.length, 2);
  options.find(option => option.props.lang === "es").props.onClick();
  assert.equal(picked, "es");
});

test("all three dashboard entry points place the shared picker in the progress card", () => {
  const dmv = readFileSync("app/dmv/dashboard/page.tsx", "utf8");
  const v1 = readFileSync("components/exam/ExamDashboard.tsx", "utf8");
  const state = readFileSync("components/exam/ExamStatePicker.tsx", "utf8");
  const dmvState = readFileSync("components/dashboard/DmvStatePicker.tsx", "utf8");
  const v2 = readFileSync("components/v2/DashboardV2.tsx", "utf8");
  assert.match(dmv, /Hero section - card with progress[\s\S]*?<DmvStateLine/);
  assert.match(dmvState, /<TestLanguageSettings \{\.\.\.language\} state=\{name\}>/);
  assert.doesNotMatch(dmv, /settled: dmvLanguages/);
  assert.match(v1, /Hero card with progress[\s\S]*?<ExamStateLine[^>]*offered=\{testLanguages\}/);
  assert.match(state, /<TestLanguageSettings[^>]*state=\{displayName\}>/);
  assert.match(state, /ownVersion \? \(lang === "es" \? "Versión nacional" : "National version"\) : name/);
  assert.doesNotMatch(v1, /testLanguagePicked\s*\|\|/);
  assert.match(v2, /Hero: tiger, one line and the step bar[\s\S]*?<TestLanguageSettings offered=\{v2Languages\(exam\)\}/);
  assert.doesNotMatch(v2, /<TestLanguageChoice/);
});
