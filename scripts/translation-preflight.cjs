// Read-only repair planning. Exact matches are leads, never evidence/approval.
const { execFileSync } = require("node:child_process");
const { resolve } = require("node:path");
const assert = require("node:assert/strict");
const { bankInputs, catalog, digest, packetFromBanks, verifyRecord } = require("./translation-review.cjs");
const ROOT = resolve(__dirname, "..");
const label = p => `${p.engine}/${p.exam}.${p.language}`;
const rowId = q => q.questionId ?? q.id;

function rows(inputs) {
  const [pair, base, translated, ids, stimuli, localized] = inputs;
  const byId = new Map(translated.map(q => [rowId(q), q]));
  return base.filter(q => ids.has(rowId(q))).map(original => {
    const id = rowId(original);
    const stimulusId = original.stimulusId;
    return { pair, id, original, translated: byId.get(id),
      originalStimulus: stimulusId ? stimuli[stimulusId] : undefined,
      translatedStimulus: stimulusId ? localized[stimulusId] : undefined };
  });
}

// Include all row scoring/format metadata, options in order, complete text and
// shared stimulus on both sides. Only instance IDs are excluded. A state is
// excluded ONLY when an explicit different sourceQuestionId identifies a
// shared upstream question; state-specific rows retain their state. Even for
// shared questions state-law fit still needs checking by the current reviewer.
// Media references aren't sufficient to prove media content equality: don't reuse.
function rowFingerprint(row, sourceOnly = false) {
  const { pair, original, translated, originalStimulus, translatedStimulus } = row;
  if (!original || !translated || (original.stimulusId && (!originalStimulus || !translatedStimulus))) return null;
  if ([original, translated, originalStimulus, translatedStimulus].some(q =>
      q && Object.keys(q).some(k => /image|figure|signid|signcode|media|diagram/i.test(k)))) return null;
  const normalize = q => {
    const { id, questionId, ...rest } = q;
    if (pair.engine === "v1" && q.sourceQuestionId && q.sourceQuestionId !== questionId) delete rest.state;
    return rest;
  };
  return digest({ engine: pair.engine, baseLanguage: pair.baseLanguage, language: pair.language,
    original: normalize(original), originalStimulus,
    ...(sourceOnly ? {} : { translated: normalize(translated), translatedStimulus }) });
}

function flags(row) {
  const { original, translated } = row;
  if (!translated) return ["missing translation"];
  const out = [];
  const english = original.explanation, target = translated.explanation;
  if (typeof target !== "string" || !target.trim()) out.push("missing explanation");
  // Triage only: Spanish can be shorter by design. The reader decides whether a rule was omitted.
  if (typeof english === "string" && typeof target === "string" && target.trim()) {
    // Same two warning signals as tools/spanish_gaps.py, using the exact loaded bank
    // rather than a global ID lookup (which can conflate different source variants).
    const sentences = text => text.replace(/\b(Mr|Mrs|Ms|Dr|Sr|Sra|EE|vs|No|Inc|e\.g|i\.e)\./g, "$1")
      .split(/(?<=[.!?])["”»')]*\s+/).filter(s => s.length > 2).length;
    if (sentences(target) < sentences(english) || (english.length > 60 && target.length < english.length * .75))
      out.push("short explanation (fewer sentences or <75% of original length)");
  }
  return out;
}

function reviewedMemory(entries) {
  const memory = new Map(), sourceMemory = new Map(), rejected = [];
  for (const { inputs, record } of entries) {
    try {
      verifyRecord(record, packetFromBanks(...inputs));
      const ids = new Set(record.questionIds);
      for (const row of rows(inputs)) {
        if (!ids.has(row.id)) continue; // a reviewed bank's unsampled rows are NOT reviewed
        const fp = rowFingerprint(row);
        if (!fp) continue;
        if (!memory.has(fp)) memory.set(fp, []);
        const provenance = { bank: label(row.pair), id: row.id, bankSha256: record.bankSha256,
          reviewer: record.reviewer, reviewedAt: record.reviewedAt };
        memory.get(fp).push(provenance);
        const sourceFp = rowFingerprint(row, true);
        if (!sourceMemory.has(sourceFp)) sourceMemory.set(sourceFp, new Map());
        const variants = sourceMemory.get(sourceFp);
        if (!variants.has(fp)) variants.set(fp, { provenance: [],
          translated: row.translated, translatedStimulus: row.translatedStimulus });
        variants.get(fp).provenance.push(provenance);
      }
    } catch (error) { rejected.push({ bank: label(inputs[0]), error: error.message }); }
  }
  return { memory, sourceMemory, rejected };
}

function plan(inputsList, memory, sourceMemory = new Map()) {
  const groups = new Map(), candidates = [];
  let suggestedRows = 0;
  let total = 0;
  for (const inputs of inputsList) {
    // Same actual loader and report validations as the gate. Does not create a record.
    packetFromBanks(...inputs);
    for (const row of rows(inputs)) {
      total++;
      const fp = rowFingerprint(row);
      const reasons = flags(row);
      const prior = fp ? memory.get(fp)?.filter(match => match.bank !== label(row.pair)) : undefined;
      const ref = { bank: label(row.pair), id: row.id };
      if (prior?.length && !reasons.length) {
        candidates.push({ ...ref, prior });
        continue;
      }
      const baseGroupKey = fp ?? `${ref.bank}/${ref.id}`;
      const alternatives = [...(sourceMemory.get(rowFingerprint(row, true))?.entries() ?? [])]
        .filter(([candidateFp]) => candidateFp !== fp)
        .map(([,variant]) => ({ ...variant, provenance: variant.provenance.filter(match => match.bank !== ref.bank) }))
        .filter(variant => variant.provenance.length);
      if (alternatives.length) suggestedRows++;
      const groupKey = digest({ baseGroupKey, alternatives: alternatives.map(v => v.provenance) });
      if (!groups.has(groupKey)) groups.set(groupKey, { refs: [], flags: reasons, original: row.original,
        translated: row.translated, originalStimulus: row.originalStimulus, translatedStimulus: row.translatedStimulus,
        alternatives });
      // Grouped rows still need distinct state/placement review.
      groups.get(groupKey).refs.push(ref);
    }
  }
  const review = [...groups.values()].sort((a,b) => b.flags.length - a.flags.length);
  const reviewBatches = [];
  for (let i = 0; i < review.length; i += 25) reviewBatches.push(review.slice(i, i + 25));
  return { total, priorExactMatches: candidates.length, suggestedRows, unmatchedRows: total - candidates.length,
    uniqueReviewGroups: review.length, flaggedGroups: review.filter(g => g.flags.length).length,
    candidates, reviewBatches };
}

function installedPair(engine, exam, language) {
  const { ALL_EXAMS, examBaseLanguage } = require("../lib/exams.ts");
  const { EXAMS_V2 } = require("../lib/v2/registry.ts");
  if (engine === "v1") {
    const item = ALL_EXAMS.find(e => e.id === exam);
    assert.ok(item, "unknown v1 exam " + exam);
    const baseLanguage = examBaseLanguage(item);
    assert.notEqual(baseLanguage, language, "not a translation");
    return { engine, exam, language, baseLanguage, variant: !!item.variantOf };
  }
  assert.equal(engine, "v2");
  const item = EXAMS_V2.find(e => e.id === exam);
  assert.ok(item, "unknown v2 exam " + exam);
  const baseLanguage = item.language ?? "en";
  assert.notEqual(baseLanguage, language, "not a translation");
  return { engine, exam, language, baseLanguage };
}

async function main(args) {
  const [engine, language, ...exams] = args;
  assert.ok(["v1", "v2"].includes(engine) && language && exams.length, "Usage: node scripts/translation-preflight.cjs <v1|v2> <language> <exam> [exam...]");
  const offered = catalog(ROOT);
  const entries = [], errors = [];
  // Existing current offered banks with actual valid record only. No invented legacy approvals.
  // Trust only approvals already committed to the local main tracking ref.
  // A staged/unmerged review is not previous memory. The current loaded pair
  // must still hash identically to that record, otherwise reject it as stale.
  const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim();
  const memoryBase = git("rev-parse", "--verify", "origin/main^{commit}");
  const files = git("ls-tree", "-r", "--name-only", memoryBase, "--", "audits/translation-reviews").split("\n");
  for (const file of files.filter(f => f.endsWith(".json")).sort()) {
    try {
      const record = JSON.parse(git("show", memoryBase + ":" + file));
      const pair = offered.find(p => p.language === language &&
        file === `audits/translation-reviews/${p.engine}/${p.exam}.${p.language}.json`);
      if (pair) entries.push({ inputs: await bankInputs(pair), record });
    } catch (error) { errors.push({ bank: file, error: error.message }); }
  }
  const { memory, sourceMemory, rejected } = reviewedMemory(entries);
  const inputs = [];
  for (const exam of [...new Set(exams)]) {
    try { const input = await bankInputs(installedPair(engine, exam, language), { allowHidden: true }); packetFromBanks(...input); inputs.push(input); }
    catch (error) { errors.push({ bank: engine + "/" + exam, error: error.message, target: true }); }
  }
  console.log(JSON.stringify({ notice: "Repair triage only. Exact previous review matches and source-identical suggestions do not approve this bank. Alternatives contain prior-bank IDs/metadata for provenance; copy only reviewed display text while preserving target IDs, keys and metadata. Read context, localized copy and the fresh final gate sample independently.",
    memoryBase, ...plan(inputs, memory, sourceMemory), errors: [...errors, ...rejected] }, null, 2));
  if (errors.some(e => e.target)) process.exitCode = 1;
}

if (require.main === module) {
  main(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1; });
}
module.exports = { rows, rowFingerprint, flags, reviewedMemory, plan };
