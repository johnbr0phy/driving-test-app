require("tsx/cjs");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { LANGUAGES } = require("../i18n/index.ts");
const { teachGroupTitle } = require("../i18n/teachGroups.ts");

test("class picker headings localize subjects and distinguish regions without hiding new groups", () => {
  const titles = ["Driving tests", "Ireland driving tests", "Canada driving tests",
    "Hungary licences and professional exams", "West Africa school exams", "Other exams"];
  for (const { code } of LANGUAGES) {
    const translated = titles.map(title => teachGroupTitle(title, code));
    assert.equal(new Set(translated).size, titles.length);
    for (const [i, label] of translated.entries()) {
      assert.ok(label && !label.includes("undefined"));
      assert.equal(label === titles[i], code === "en", code + " " + label);
    }
    assert.equal(teachGroupTitle("New subject", code), "New subject");
  }
  assert.equal(teachGroupTitle(titles[3], "hu"), "Magyarország · Engedélyek és szakmai vizsgák");
});
