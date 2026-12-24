// CI gate for newly offered practice languages, including restored hidden banks.
// A record binds a real independent bilingual sample to the exact review inputs.
// It is evidence of review, not an automated judgement of translation quality.
const { createHash } = require("node:crypto");
const { execFileSync } = require("node:child_process");
const { existsSync, mkdtempSync, readFileSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join, resolve } = require("node:path");
const assert = require("node:assert/strict");

const ROOT = resolve(__dirname, "..");
const readJson = path => JSON.parse(readFileSync(path, "utf8"));
const key = ({ engine, exam, language }) => `${engine}/${exam}.${language}`;
const sorted = list => [...list].sort();
const canonical = value => JSON.stringify(value, (_key, item) =>
  item && typeof item === "object" && !Array.isArray(item)
    ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0))
    : item);
const digest = value => createHash("sha256").update(canonical(value)).digest("hex");

function catalog(root) {
  // Registry-only: no bank imports. Native-language exams are not translations.
  process.env.TSX_TSCONFIG_PATH = join(root, "tsconfig.json");
  require("tsx/cjs");
  const { ALL_EXAMS, examPracticeLanguages, examBaseLanguage } = require(join(root, "lib/exams.ts"));
  const { EXAMS_V2 } = require(join(root, "lib/v2/registry.ts"));
  const { v2Languages } = require(join(root, "lib/v2/languages.ts"));
  return [
    ...ALL_EXAMS.flatMap(exam => examPracticeLanguages(exam).filter(lang => lang !== examBaseLanguage(exam))
      .map(language => ({ engine: "v1", exam: exam.id, baseLanguage: examBaseLanguage(exam), language, variant: !!exam.variantOf }))),
    ...EXAMS_V2.flatMap(exam => v2Languages(exam).filter(lang => lang !== (exam.language ?? "en"))
      .map(language => ({ engine: "v2", exam: exam.id, baseLanguage: exam.language ?? "en", language }))),
  ];
}

function baseCatalog(base) {
  // Evaluate the *actual* previous picker registries, not guessed paths or a
  // list of changed JSON files. A bank staged but never offered is not approval.
  // The registries import lib/ metadata, not the (much larger) question data.
  const dir = mkdtempSync(join(tmpdir(), "tt-translation-review-"));
  try {
    const archive = execFileSync("git", ["archive", "--format=tar", base, "lib", "tsconfig.json"], {
      cwd: ROOT, maxBuffer: 64 * 1024 * 1024,
    });
    execFileSync("tar", ["-xf", "-", "-C", dir], { input: archive });
    const result = execFileSync(process.execPath, [__filename, "--catalog", dir], {
      cwd: dir, encoding: "utf8", maxBuffer: 4 * 1024 * 1024,
    });
    return JSON.parse(result);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function newlyOffered(previous, current) {
  const old = new Set(previous.map(row => `${key(row)}:${row.baseLanguage}`));
  return current.filter(row => !old.has(`${key(row)}:${row.baseLanguage}`));
}

function sampleIds(ids) {
  assert.ok(ids.length && new Set(ids).size === ids.length, "bank must have unique translated question IDs");
  // At least 20 (or all the items in a smaller bank), up to 40 for larger banks.
  // Spread across the whole bank rather than checking only the opening questions.
  const size = Math.min(ids.length, Math.max(20, Math.min(40, Math.ceil(ids.length / 10))));
  if (size === 1) return [ids[0]];
  return Array.from({ length: size }, (_, i) => ids[Math.floor(i * (ids.length - 1) / (size - 1))]);
}

function packetFromBanks(pair, base, translated, translatedIds, stimuli = {}, translatedStimuli = {}, copy) {
  const idOf = row => row.questionId ?? row.id;
  const baseById = new Map(base.map(row => [idOf(row), row]));
  const translatedById = new Map(translated.map(row => [idOf(row), row]));
  const ids = base.map(idOf).filter(id => translatedIds.has(id));
  assert.equal(ids.length, translatedIds.size, `${key(pair)}: unknown translated question IDs`);
  const required = sampleIds(ids);
  const rows = ids.map(id => {
    assert.ok(translatedById.has(id), `${key(pair)}: missing translated row ${id}`);
    const original = baseById.get(id);
    return { id, original, translated: translatedById.get(id) };
  });
  const requiredSet = new Set(required);
  const sample = rows.filter(row => requiredSet.has(row.id));
  // Shared passages matter just as much as the question wording.
  const stimulusIdsFor = questionIds => sorted(new Set(questionIds.map(id => baseById.get(id)?.stimulusId).filter(Boolean)));
  const sampleStimuli = stimulusIdsFor(required).map(id => {
    assert.ok(stimuli[id] && translatedStimuli[id], `${key(pair)}: missing shared passage ${id}`);
    return { id, original: stimuli[id], translated: translatedStimuli[id] };
  });
  // Hash the whole pair, including all unsampled rows, passages and localized
  // exam copy. Editing either source or translation invalidates this evidence.
  const { engine, exam, baseLanguage, language } = pair;
  const identity = { engine, exam, baseLanguage, language };
  return {
    ...identity, bankSha256: digest({ ...identity, base, translated, stimuli, translatedStimuli, copy }),
    questionCount: ids.length, ids, required, sample, sampleStimuli, stimulusIdsFor,
  };
}

function bankInputs(pair, { allowHidden = false } = {}) {
  require("tsx/cjs");
  if (pair.engine === "v1") {
    const { getExamQuestions, getTranslatedExamQuestions } = require("../lib/examData.ts");
    const { ALL_EXAMS } = require("../lib/exams.ts");
    require(join(ROOT, "lib/banks", pair.variant ? "states" : "", pair.exam + ".ts"));
    const base = getExamQuestions(pair.exam);
    const translated = getTranslatedExamQuestions(pair.exam, pair.language);
    const exam = ALL_EXAMS.find(exam => exam.id === pair.exam);
    return [pair, base, translated, new Set(base.map(q => q.questionId)), {}, {}, allowHidden ? exam.translations?.[pair.language] : exam.translations[pair.language]];
  }
  const { getBank } = require("../lib/v2/bank.ts");
  const { spanishBank } = require("../lib/v2/spanishBank.ts");
  // This is the exact full-bank overlay used by getV2BankForAccess. A future
  // language must adapt this gate to its actual loader rather than approve a
  // base-language fallback. Loading the bank directly avoids Next.js-only
  // extensionless dynamic imports in the standalone Node CLI.
  assert.equal(pair.language, "es", `${key(pair)}: unsupported V2 translation loader; extend review gate with it`);
  require(join(ROOT, "lib/v2/banks", pair.exam + ".ts"));
  const overlay = readJson(join(ROOT, "data", "v2-es", pair.exam + ".json"));
  const copy = readJson(join(ROOT, "lib/v2/spanishCopy.json"))[pair.exam];
  assert.ok(copy, `${key(pair)}: missing exam copy`);
  const base = getBank(pair.exam);
  const localized = spanishBank(pair.exam, base, overlay);
  return [pair, base.questions, localized.questions,
    new Set(Object.keys(overlay.questions)), base.stimuli, localized.stimuli, copy];
}

async function packet(pair) {
  return packetFromBanks(...bankInputs(pair));
}

function verifyRecord(record, report, previousRecord) {
  const label = key(report);
  for (const field of ["engine", "exam", "language", "baseLanguage", "bankSha256"]) {
    assert.equal(record[field], report[field], `${label}: wrong or stale ${field}; reread final bank`);
  }
  assert.equal(record.version, 1, `${label}: unexpected review record version`);
  assert.equal(record.verdict, "approved", `${label}: review must approve the final bank`);
  assert.ok(!previousRecord || canonical(previousRecord) !== canonical(record),
    `${label}: new enablement requires a fresh review, not the previously stored approval`);
  const identity = value => typeof value === "string" && value.trim().length > 0;
  assert.ok(identity(record.author) && identity(record.reviewer)
    && record.author.trim().toLowerCase() !== record.reviewer.trim().toLowerCase(),
    `${label}: record distinct author and independent reviewer sessions`);
  assert.ok(typeof record.reviewedAt === "string" && /^\d{4}-\d{2}-\d{2}$/.test(record.reviewedAt)
    && !Number.isNaN(Date.parse(record.reviewedAt))
    && new Date(record.reviewedAt).toISOString().slice(0, 10) === record.reviewedAt
    && record.reviewedAt <= new Date().toISOString().slice(0, 10), `${label}: review date is missing or invalid`);
  const ids = record.questionIds;
  assert.ok(Array.isArray(ids) && new Set(ids).size === ids.length && ids.every(id => report.ids.includes(id)),
    `${label}: sample IDs missing, duplicate or absent from bank`);
  assert.ok(report.required.every(id => ids.includes(id)), `${label}: review the spread sample in the packet`);
  const passages = record.stimulusIds;
  assert.ok(Array.isArray(passages) && canonical(sorted(passages)) === canonical(report.stimulusIdsFor(ids)),
    `${label}: review shared passages for all sampled questions`);
  assert.ok(identity(record.notes), `${label}: independent review findings are missing`);
}

async function check(base) {
  const current = catalog(ROOT);
  const added = newlyOffered(baseCatalog(base), current);
  let failed = 0;
  for (const pair of added) {
    const relative = `audits/translation-reviews/${pair.engine}/${pair.exam}.${pair.language}.json`;
    const path = join(ROOT, relative);
    try {
      assert.ok(existsSync(path), `${key(pair)}: no independent bilingual review record; see docs/claude/v1-engine.md`);
      const previousPath = execFileSync("git", ["ls-tree", "--name-only", base, "--", relative], { cwd: ROOT, encoding: "utf8" }).trim();
      const previousRecord = previousPath
        ? JSON.parse(execFileSync("git", ["show", `${base}:${relative}`], { cwd: ROOT, encoding: "utf8" }))
        : undefined;
      verifyRecord(readJson(path), await packet(pair), previousRecord);
      console.log(`${key(pair)}: bilingual review evidence present`);
    } catch (error) {
      failed++;
      console.error(error.message);
    }
  }
  console.log(`Translation enablement: ${added.length} newly offered, ${failed} blocked`);
  return failed === 0;
}

async function main(args) {
  if (args[0] === "--catalog" && args.length === 2) {
    console.log(JSON.stringify(catalog(resolve(args[1]))));
    return;
  }
  if (args[0] === "--base" && args.length === 2) {
    if (!await check(args[1])) process.exitCode = 1;
    return;
  }
  if (args[0] === "--packet" && args.length === 4) {
    const [engine, exam, language] = args.slice(1);
    const pair = catalog(ROOT).find(row => row.engine === engine && row.exam === exam && row.language === language);
    assert.ok(pair, "This practice language is not offered in the working tree; wire it locally for review, do not deploy it");
    const { ids, stimulusIdsFor, ...report } = await packet(pair);
    console.log(JSON.stringify(report, null, 2));
    return;
  }
  throw new Error("Usage: node scripts/translation-review.cjs --base <git-ref> | --packet <v1|v2> <exam-id> <language>");
}

if (require.main === module) main(process.argv.slice(2)).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
module.exports = { newlyOffered, sampleIds, packetFromBanks, verifyRecord, bankInputs, catalog, digest };
