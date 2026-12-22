/**
 * Duplicate check for build candidates (John, 2026-12-03: four real estate
 * tests and a California life and health test were built although the state
 * versions of Real Estate and Life & Health Insurance already covered them).
 *
 * Every pick runs through this before anyone researches or writes a question:
 * scripts/check-duplicates.ts, scripts/build-queue.ts and the build workflows
 * all call it. A candidate is
 *  - "block": already built (same id, same name, or a state version of an
 *    existing family covers it). Never build it.
 *  - "review": the site search finds a related test. Build only when the
 *    backlog entry carries `notDuplicate`, one sentence on why the real exam is
 *    a different test from each hit listed.
 *  - "clear": nothing on Tigertest is close.
 *
 * Since Dec 12 2026 it also flags a US state version of a national exam that has
 * no state family yet ("Florida CNA exam" next to the national CNA exam) as a
 * review: John found CNA, security guard and cosmetology built as separate state
 * exams. Make the national exam a family first, then add the state as a row in
 * lib/stateVariantSpecs.json with an ID block from lib/stateIdBands.ts. A state
 * of a family with no row for it yet (security guard, a family with no states
 * yet) is a review that says to add the row.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ALL_EXAMS, EXAMS, EXAM_VARIANTS } from "./exams";
import { EXAMS_V2 } from "./v2/registry";
import { TEST_CATALOG } from "./testCatalog";
import { searchAllTests } from "./testSearch";
import { regionOfTest, type Region } from "./region";
import { STATE_FAMILIES, stateFamilyEntry } from "./stateFamilies";
import { states } from "@/data/states";

export interface DuplicateCandidate {
  id: string;
  name: string;
  region?: string;
  search?: string[];
  /** Why the real exam differs from every related test the search finds. */
  notDuplicate?: string;
}

export interface DuplicateResult {
  id: string;
  verdict: "block" | "review" | "clear";
  /** True when the candidate may be built: clear, or review with a notDuplicate note. */
  buildable: boolean;
  reasons: string[];
}

/** Words that say nothing about which exam it is. */
const FILLER = new Set(
  "a an and the of for in on to with by at or exam exams test tests practice question questions written theory knowledge license licence licensing licensed certificate certification certified state official course class prep online free new 2026 2027 level part paper".split(
    " ",
  ),
);

function words(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/&/g, " and ")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

function significant(s: string, drop: Set<string> = new Set()): string[] {
  return words(s).filter((w) => !FILLER.has(w) && !drop.has(w));
}

/** US states named in the text ("new york real estate" -> New York). */
function statesIn(text: string): { code: string; name: string }[] {
  const t = ` ${words(text).join(" ")} `;
  return states.filter((s) => t.includes(` ${s.name.toLowerCase()} `)).map((s) => ({ code: s.code, name: s.name }));
}

const STATE_WORDS = new Set(states.flatMap((s) => words(s.name)));

/** Family words that are too generic to tie a candidate to a family on their own. */
const WEAK_FAMILY_WORDS = new Set(["insurance", "agent", "sales", "salesperson", "producer", "lines", "property", "business", "law"]);

/** US exams with no state versions and no state in their name, with the words that identify each. */
const FAMILY_IDS = new Set<string | undefined>([...STATE_FAMILIES, ...EXAM_VARIANTS.map((v) => v.variantOf)]);
const NATIONAL_WITHOUT_FAMILY = EXAMS.filter(
  (e) => !FAMILY_IDS.has(e.id) && regionOfTest(e.id) === "US" && statesIn(`${e.name} ${e.shortName ?? ""}`).length === 0,
).map((e) => ({
  id: e.id,
  name: e.name,
  strong: [...new Set(significant(e.shortName || e.name, STATE_WORDS))].filter((w) => !WEAK_FAMILY_WORDS.has(w)),
}));

/** State families (lib/stateFamilies.ts) with the words that identify each, for states they have no row for yet. */
const strongWords = (name: string) => [...new Set(significant(name, STATE_WORDS))].filter((w) => !WEAK_FAMILY_WORDS.has(w));
const STATE_FAMILY_WORDS = STATE_FAMILIES.flatMap((familyId) => {
  const e = EXAMS.find((x) => x.id === familyId);
  if (!e) return [];
  // "Business and Law" says nothing on its own, so that family goes by its full name ("contractor").
  // "Georgia adjuster exam" is the claims adjuster family without the word "claims".
  const short = strongWords(e.shortName || e.name).filter((w) => w !== "claims");
  const standalone: Record<string, string> = stateFamilyEntry(familyId)?.standaloneStates ?? {};
  return [{ id: e.id, name: e.name, strong: short.length > 0 ? short : strongWords(e.name), standalone }];
});

/** Trades with their own contractor exam: "Florida roofing contractor" is not the business and law exam. */
const CONTRACTOR_TRADE = /\b(roof\w*|electric\w*|plumb\w*|hvac|mechanical|landscap\w*|pool|solar|paint\w*|drywall|concrete|masonry)\b/;

export function checkDuplicate(c: DuplicateCandidate, repoRoot = process.cwd()): DuplicateResult {
  const block: string[] = [];
  const review: string[] = [];
  const id = c.id.toLowerCase();

  // 1. Same id anywhere on the site.
  if (ALL_EXAMS.some((e) => e.id === id)) block.push(`id "${id}" is already a v1 exam`);
  if (EXAMS_V2.some((e) => e.id.toLowerCase() === id)) block.push(`id "${id}" is already a v2 exam`);
  if (TEST_CATALOG.some((t) => t.id === id)) block.push(`id "${id}" is already in the catalog`);
  if (existsSync(join(repoRoot, "docs/exams", `${id}.md`))) block.push(`docs/exams/${id}.md exists`);

  const text = [c.name, ...(c.search ?? [])].join(" ");
  const candWords = new Set(significant(c.name, STATE_WORDS));

  // 2. A state version of an existing family covers it
  //    ("Florida Real Estate Sales Associate" = Real Estate, Florida version).
  for (const st of statesIn(text)) {
    for (const v of EXAM_VARIANTS.filter((x) => x.jurisdiction?.code === st.code)) {
      const family = ALL_EXAMS.find((e) => e.id === v.variantOf);
      const familyWords = significant(`${family?.name ?? ""} ${family?.shortName ?? ""}`, STATE_WORDS);
      const strong = familyWords.filter((w) => !WEAK_FAMILY_WORDS.has(w));
      const shared = familyWords.filter((w) => candWords.has(w) || words(text).includes(w));
      const sharedStrong = shared.filter((w) => !WEAK_FAMILY_WORDS.has(w));
      if (v.variantOf === "contractorlaw" && CONTRACTOR_TRADE.test(words(text).join(" "))) {
        if (shared.length > 0) review.push(`trade exam next to a state version: "${v.name}" (${v.id})`);
      } else if (sharedStrong.length > 0 || (strong.length === 0 && shared.length > 0)) {
        block.push(`state version exists: "${v.name}" (${v.id}, ${st.name} version of ${v.variantOf})`);
      } else if (shared.length > 0) {
        review.push(`state version shares "${shared.join(", ")}": "${v.name}" (${v.id})`);
      }
    }
  }

  // 3. Same exam under another id: an existing test whose name carries every
  //    significant word of the candidate's name, or the reverse.
  const nameWords = significant(c.name);
  for (const t of TEST_CATALOG) {
    if (t.id === id) continue;
    const tw = new Set(significant(`${t.name}`));
    if (tw.size === 0 || nameWords.length === 0) continue;
    const candInT = nameWords.every((w) => tw.has(w));
    const tInCand = [...tw].every((w) => nameWords.includes(w));
    if (candInT) block.push(`an existing test already carries the name: "${t.name}" (${t.id})`);
    else if (tInCand) review.push(`broader test on the site: "${t.name}" (${t.id})`);
  }

  // 4. What a visitor finds when they search the site for it.
  const region = (c.region && c.region !== "GLOBAL" ? c.region : "US") as Region;
  const seen = new Set<string>();
  for (const q of [c.name, ...(c.search ?? [])]) {
    const res = searchAllTests(q, region);
    if (res.fuzzy || res.partial) continue;
    for (const hit of res.hits.slice(0, 3)) {
      if (hit.key === id || seen.has(hit.key)) continue;
      seen.add(hit.key);
      const tw = new Set(significant(hit.title, STATE_WORDS));
      const overlap = [...candWords].filter((w) => tw.has(w));
      if (hit.key.includes("-") && overlap.length > 0) block.push(`search "${q}" opens state version "${hit.title}" (${hit.key})`);
      else if (overlap.length > 0) review.push(`search "${q}" finds "${hit.title}" (${hit.key})`);
    }
  }

  // 5. A US state version of a national exam that has no state family yet
  //    ("Florida CNA exam" next to the national CNA exam). Every strong word of
  //    the national exam's name must appear, so "Texas food handler" matches the
  //    food handler exam but a passing word does not.
  const candStates = statesIn(text);
  if (candStates.length > 0) {
    const textWords = new Set(words(text));
    for (const e of NATIONAL_WITHOUT_FAMILY) {
      if (e.id === id) continue;
      if (e.strong.length > 0 && e.strong.every((w) => textWords.has(w))) {
        for (const st of candStates) {
          review.push(
            `${st.name} version of "${e.name}" (${e.id}), which has no state family yet: make ${e.id} a family first, then add ${st.name} as a row. Do not build a standalone state exam.`,
          );
        }
      }
    }
  }

  // 6. A US state version of a state family that has no row for that state yet
  //    ("California guard card exam" once security guard is a family): it is a
  //    new row, never a standalone exam.
  if (candStates.length > 0) {
    const textWords = new Set(words(text));
    for (const f of STATE_FAMILY_WORDS) {
      if (f.id === id || f.strong.length === 0 || !f.strong.every((w) => textWords.has(w))) continue;
      for (const st of candStates) {
        if (EXAM_VARIANTS.some((v) => v.variantOf === f.id && v.jurisdiction?.code === st.code)) continue;
        if (f.standalone[st.code]) {
          if (f.standalone[st.code] !== id) review.push(`${st.name} has its own standalone test for "${f.name}": ${f.standalone[st.code]}. Never add a ${st.name} row.`);
          continue;
        }
        review.push(
          `${st.name} version of "${f.name}" (${f.id}), a state family with no ${st.name} row yet: add ${st.name} as a row in lib/stateVariantSpecs.json. Do not build a standalone state exam.`,
        );
      }
    }
  }

  const uniq = (xs: string[]) => [...new Set(xs)];
  if (block.length) return { id, verdict: "block", buildable: false, reasons: uniq(block) };
  if (review.length) return { id, verdict: "review", buildable: Boolean(c.notDuplicate?.trim()), reasons: uniq(review) };
  return { id, verdict: "clear", buildable: true, reasons: [] };
}
