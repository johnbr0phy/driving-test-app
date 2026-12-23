// Regenerate after adding or removing a Spanish v2 bank or its exam copy.
// The browser only needs ids and catalog labels, never server-only questions.
const { existsSync, readdirSync, writeFileSync } = require("node:fs");
const { resolve } = require("node:path");
const copy = require("../lib/v2/spanishCopy.json");
const folder = resolve(__dirname, "../data/v2-es");
const ids = readdirSync(folder)
  .filter(name => /^[a-z0-9-]+\.json$/.test(name))
  .map(name => name.slice(0, -5))
  .filter(id => copy[id] && existsSync(resolve(__dirname, "../lib/v2/banks/" + id + ".ts")))
  .sort();
writeFileSync(resolve(__dirname, "../lib/v2/spanishIds.json"), JSON.stringify(ids, null, 2) + "\n");
const names = Object.fromEntries(ids.map(id => {
  const { name, shortName } = copy[id];
  return [id, { name, shortName }];
}));
writeFileSync(resolve(__dirname, "../lib/v2/spanishNames.json"), JSON.stringify(names, null, 2) + "\n");
console.log("Registered " + ids.length + " Spanish v2 exams.");
