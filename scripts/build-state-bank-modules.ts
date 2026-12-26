/**
 * Writes the bank modules of every state version (EXAM_VARIANTS):
 *
 *   lib/banks/states/<variantId>.ts   one state's bank, its own chunk; the
 *                                     app/<family>/[state] pages load it on
 *                                     demand (lib/stateBankLoader.ts)
 *   lib/banks/<family>States.ts       every state of a family, for the state
 *                                     landings, tests and lib/banks/all.ts
 *   data/universal/shared/<stem>-questions.json
 *                                     the rows a family's states list from other
 *                                     state banks (and, in the same list, from the
 *                                     national bank), so that one state's chunk
 *                                     does not hold every bank it draws on
 *
 *   npx tsx scripts/build-state-bank-modules.ts [--check]
 *
 * Run it after adding a state version or changing a question another state lists.
 * --check fails when a file is missing or stale; tests/state-variant-specs.test.cjs runs it.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { EXAM_VARIANTS, getExamById, stateBankTotal } from "@/lib/exams";
import { withUniversal, type UniversalList } from "@/lib/stateUniversal";
import type { Question } from "@/types";
import { STATE_FAMILY_REGISTRY } from "@/lib/stateFamilies";
import { translatedQuestions } from "@/lib/translatedQuestions";
import { stateSpanishTranslation } from "@/lib/stateSpanish";
import { stateSpanishLanding } from "@/lib/stateSpanishLanding";

/** Family id -> bank file stem (data/<stem>-<st>-questions.json) and aggregate module, from lib/stateFamilies.ts. */
export const STATE_BANK_FAMILIES: Record<string, { stem: string; module: string; label: string }> = Object.fromEntries(
  STATE_FAMILY_REGISTRY.map((f) => [f.id, { stem: f.bankStem, module: f.bankModule, label: f.bankLabel }])
);

const root = join(__dirname, "..");
/** Families whose exams test the same general material, so a state may also list the others' questions. */
const BEAUTY = ["cosmetology", "esthetician", "nailtech", "barber"];
const RELATED: Record<string, string[]> = {
  ...Object.fromEntries(BEAUTY.map((family) => [family, BEAUTY])),
  // Title agents are tested on the ownership, deed, lien and closing questions brokers are. Not the other way round.
  titleagent: ["realestatebroker"],
};
/** The state banks a family's lists may draw on: its own states', and those of related families. */
const listableBanks = (family: string) =>
  EXAM_VARIANTS.filter((v) => v.variantOf === family || !!RELATED[family]?.includes(v.variantOf as string))
    .map((v) => `data/${STATE_BANK_FAMILIES[v.variantOf as string].stem}-${v.jurisdiction!.code.toLowerCase()}-questions.json`);
const check = process.argv.includes("--check");
const files = new Map<string, string>();
const spanishIds: string[] = [];
/** Bank stem -> the state-bank rows its states list, by ID. */
const shared = new Map<string, Map<string, Question>>();
const readBank = (path: string) => JSON.parse(readFileSync(join(root, path), "utf8")) as Question[];

for (const v of EXAM_VARIANTS) {
  const fam = STATE_BANK_FAMILIES[v.variantOf as string];
  if (!fam) throw new Error(`${v.id}: family ${v.variantOf} has no entry in STATE_BANK_FAMILIES`);
  const bank = `data/${fam.stem}-${v.jurisdiction!.code.toLowerCase()}-questions.json`;
  if (!existsSync(join(root, bank))) throw new Error(`${v.id}: ${bank} is missing`);
  // The row's `bank` counts the whole bank; what the state's own file lacks comes from data/universal/<id>.json.
  const own = readBank(bank);
  const listPath = `data/universal/${v.id}.json`;
  const listed = existsSync(join(root, listPath));
  if (listed && !v.stateBank) throw new Error(`${v.id}: ${listPath} needs "bank" counts on the row in lib/stateVariantSpecs.json`);
  let questions = own;
  let bankText = `questions as Question[]`;
  let listImports = "";
  if (listed) {
    const list = JSON.parse(readFileSync(join(root, listPath), "utf8")) as UniversalList;
    const national = `data/${fam.stem}-questions.json`;
    const siblings = Array.isArray(list.bank) ? list.bank : null;
    if (list.exam !== v.id || (!siblings && list.bank !== national)) throw new Error(`${listPath}: expected ${v.id} and ${national}`);
    const listedIds = new Set(Object.values(list.categories).flat());
    const source: Question[] = [];
    for (const path of siblings ?? [national]) {
      if (siblings && path !== national && (path === bank || !listableBanks(v.variantOf as string).includes(path))) throw new Error(`${listPath}: ${path} is not a bank this family may list`);
      const rows = readBank(path);
      if (siblings && !rows.some((q) => listedIds.has(q.questionId))) throw new Error(`${listPath}: no listed question comes from ${path}`);
      source.push(...rows);
    }
    const prefixes = { state: v.questionIdPrefix, national: getExamById(v.variantOf!)!.questionIdPrefix };
    // Fails here, before anything is written, on an unknown or repeated question or an ID that would change the form.
    questions = withUniversal(own, source, list, v.jurisdiction!.code, prefixes);
    let sourcePath = national;
    if (siblings) {
      sourcePath = `data/universal/shared/${fam.stem}-questions.json`;
      const rows = shared.get(fam.stem) ?? new Map<string, Question>();
      for (const q of source) if (listedIds.has(q.questionId)) rows.set(q.questionId, q);
      shared.set(fam.stem, rows);
    }
    listImports = `import national from "@/${sourcePath}";\nimport list from "@/${listPath}";\nimport { withUniversal } from "@/lib/stateUniversal";\n`;
    bankText = `withUniversal(questions as Question[], national as Question[], list, ${JSON.stringify(v.jurisdiction!.code)}, ${JSON.stringify(prefixes)})`;
  }
  if (v.stateBank && questions.length !== stateBankTotal(v)) throw new Error(`${v.id}: ${questions.length} questions, "bank" in lib/stateVariantSpecs.json adds up to ${stateBankTotal(v)}`);
  for (const [category, n] of Object.entries(v.stateBank ?? {})) {
    const have = questions.filter((q) => q.category === category).length;
    if (have !== n) throw new Error(`${v.id}: ${category} has ${have} questions, "bank" in lib/stateVariantSpecs.json says ${n}`);
  }
  const overlay = `i18n/${v.id}/es.json`;
  const spanish = existsSync(join(root, overlay));
  if (spanish) {
    // The picker and landing must never advertise an unfinished bank: the overlay needs every listed question too, under its ID here.
    translatedQuestions(questions,
      JSON.parse(readFileSync(join(root, overlay), "utf8")), `${v.id}/es`);
    stateSpanishLanding({ ...v, translations: { es: stateSpanishTranslation(v) } });
    spanishIds.push(v.id);
  }
  const languages = spanish ? ["es"] : [];
  for (const language of ["ko", "zh"] as const) {
    if (!v.translations?.[language]) continue;
    const path = `i18n/${v.id}/${language}.json`;
    translatedQuestions(questions, JSON.parse(readFileSync(join(root, path), "utf8")), `${v.id}/${language}`);
    languages.push(language);
  }
  files.set(
    `lib/banks/states/${v.id}.ts`,
    `// Generated by scripts/build-state-bank-modules.ts. Do not edit.\n` +
      `import { Question } from "@/types";\n` +
      `import questions from "@/${bank}";\n` +
      languages.map(lang => `import ${lang} from "@/i18n/${v.id}/${lang}.json";\n`).join("") +
      listImports +
      `import { registerExamBanks } from "@/lib/examData";\n\n` +
      `registerExamBanks({ ${JSON.stringify(v.id)}: ${bankText} }` +
      (languages.length ? `, { ${JSON.stringify(v.id)}: { ${languages.join(", ")} } }` : "") +
      `);\n`
  );
}
files.set("lib/stateSpanishIds.json", JSON.stringify(spanishIds.sort(), null, 2) + "\n");
for (const [familyId, fam] of Object.entries(STATE_BANK_FAMILIES)) {
  const ids = EXAM_VARIANTS.filter((v) => v.variantOf === familyId).map((v) => v.id);
  files.set(
    `lib/banks/${fam.module}.ts`,
    `// Generated by scripts/build-state-bank-modules.ts. Do not edit.\n` +
      `// Every state version of the ${fam.label} family, for the state landings, tests and\n` +
      `// lib/banks/all.ts. App pages never import this: they load one state's chunk\n` +
      `// on demand through lib/stateBankLoader.ts.\n` +
      ids.map((id) => `import "./states/${id}";\n`).join("")
  );
}

for (const [stem, rows] of shared) {
  const sorted = [...rows.values()].sort((a, b) => (a.questionId < b.questionId ? -1 : 1));
  files.set(`data/universal/shared/${stem}-questions.json`, JSON.stringify(sorted, null, 1) + "\n");
}

const stale: string[] = [];
const generatedDirs = ["lib/banks/states", "data/universal/shared"];
for (const dir of generatedDirs) mkdirSync(join(root, dir), { recursive: true });
for (const [path, text] of files) {
  const full = join(root, path);
  if (existsSync(full) && readFileSync(full, "utf8") === text) continue;
  stale.push(path);
  if (!check) writeFileSync(full, text);
}
for (const dir of generatedDirs) {
  for (const name of readdirSync(join(root, dir))) {
    if (files.has(`${dir}/${name}`)) continue;
    stale.push(`${dir}/${name} (no state version uses it)`);
    if (!check) unlinkSync(join(root, dir, name));
  }
}
if (check && stale.length) {
  console.error(`State bank modules are stale: run npx tsx scripts/build-state-bank-modules.ts\n  ${stale.join("\n  ")}`);
  process.exit(1);
}
console.log(check ? `State bank modules are current (${files.size} files).` : `Wrote ${stale.length} of ${files.size} state bank module files.`);
