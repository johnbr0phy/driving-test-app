import { SEARCH_LEADS, TEST_CATALOG, TestCatalogEntry, haystack, searchAliases } from "./testCatalog";
import { EXAM_VARIANTS } from "./exams";
import { STATE_FAMILY_REGISTRY, stateFamilyEntry, type StateFamilyEntry } from "./stateFamilies";
import { regionOfTest, REGIONS, Region, TestRegion } from "./region";
import { states } from "@/data/states";
import { HSPT_SCHOOLS } from "./hsptSchools";

// The search behind the Google-style homepage (/, SearchHome). Pure, so it runs on
// the client on every keystroke. A result is either a catalog test or a DMV
// state ("california dmv" goes straight to that state's DMV dashboard).

export interface SearchHit {
  /** Stable key, the test id or `dmv:CA`. */
  key: string;
  test: TestCatalogEntry;
  title: string;
  subtitle: string;
  /** Where a tap goes: the dashboard, so the visitor starts at once. */
  href: string;
  region: TestRegion;
}

export interface SearchResult {
  hits: SearchHit[];
  /** True when nothing matched exactly and the hits come from typo matching. */
  fuzzy: boolean;
  /** True when no test matched every word: the hits are only near misses, so the search counts as not found. */
  partial?: boolean;
}

const MAX_HITS = 8;

/** Normalise a query the same way for matching and for tracking. */
export function normalizeQuery(q: string): string {
  return q.toLowerCase().replace(/[^\p{L}\p{N}+#&.' -]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}

const words = (s: string) => s.split(/[^\p{L}\p{N}+]+/u).filter(Boolean);

/** Edit distance, capped: returns max+1 as soon as it is exceeded. */
function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      rowMin = Math.min(rowMin, cur[j]);
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

// Words nearly every test has in its name or blurb. Dropped from a query when
// it has other words, so "sat practice test" searches for "sat".
const GENERIC = new Set([
  "practice", "test", "tests", "exam", "exams", "mock", "free", "quiz", "questions", "question", "prep", "online", "sample", "paper", "papers", "2026", "2027",
  // The same words in the other homepage languages, typed into /de, /it, /gr... (Nov 2026)
  "prüfung", "pruefung", "übung", "uebung", "übungstest", "kostenlos", "fragen", // de
  "examen", "exámenes", "gratis", "preguntas", "práctica", "practica", // es
  "exame", "exames", "teste", "testes", "grátis", "treino", "perguntas", // pt
  "examens", "gratuit", "entraînement", "entrainement", // fr
  "esame", "esami", "prova", "prove", "esercitazione", "domande", // it
  "oefenen", "oefentoets", "oefenexamen", "toets", "vragen", // nl
  "prov", "övningsprov", "ovningsprov", "frågor", // sv
  "prøve", "prøver", "øvelsesprøve", "spørgsmål", // da
  "øvingsprøve", "øvingsprøver", "spørsmål", // nb
  "koe", "kokeet", "harjoituskoe", "harjoituskokeet", "ilmainen", "kysymykset", // fi
  "vizsga", "teszt", "tesztek", "gyakorló", "ingyenes", "kérdések", // hu
  "chestionare", "gratuite", "întrebări", // ro
  "τεστ", "εξέταση", "εξετάσεις", "δωρεάν", "ερωτήσεις", // el
]);

// Spellings and plurals of one word, so "maths" (UK) finds the SAT's "math",
// "licence" finds "license" and the reverse. Applied to every query term.
const SYNONYMS: Record<string, string> = {
  maths: "math", mathematics: "math", mathematical: "math", sciences: "science",
  licence: "license", licences: "license", licenses: "license", defence: "defense",
  practise: "practice", programme: "program", programmes: "program",
  drivers: "driver", learners: "learner", nurses: "nurse", teachers: "teacher", electricians: "electrician",
  plumbers: "plumber", welders: "welder", carpenters: "carpenter", firefighters: "firefighter", guards: "guard", banks: "bank",
};

function queryTerms(normalizedQuery: string): string[] {
  // PRC also names the Philippine regulator. Expand it only in the reported TOEFL phrase.
  const text = normalizedQuery.replace(/\b(toefl(?: ibt)? reading) prc\b/g, "$1 practice");
  return words(text.replace(/'s\b/g, "")).map((term) => SYNONYMS[term] ?? term);
}

/**
 * One key for every way of typing the same search, for grouping them in
 * /admin: generic words dropped, spellings folded, words sorted. "CNA
 * practice test", "cna exam" and "exam cna" are all "cna".
 */
export function searchIntentKey(query: string): string {
  const all = queryTerms(normalizeQuery(query));
  const specific = all.filter((t) => !GENERIC.has(t));
  return [...new Set(specific.length > 0 ? specific : all)].sort().join(" ");
}

/** Other spellings a term also matches in a test's text ("license" matches "licence"). */
const FORMS: Record<string, string[]> = { license: ["license", "licence"], defense: ["defense", "defence"] };

// Topic words: a subject, a field or a kind of test that many countries have.
// A query made only of these (plus generic words) is a topic search ("maths",
// "driving test", "police exam"), not a test's name, so tests about the topic
// come first and, among them, the visitor's own country leads instead of
// whichever country's test happens to have the word in its name.
const TOPICS = new Set([
  // school subjects
  "math", "english", "science", "reading", "writing", "grammar", "spelling", "vocabulary", "biology", "chemistry", "physics",
  "history", "geography", "algebra", "geometry", "calculus", "arithmetic", "statistics", "numeracy", "literacy", "economics",
  // school and admissions
  "school", "primary", "secondary", "high", "kids", "children", "entrance", "admission", "admissions", "college", "university", "scholarship", "grade",
  // driving
  "driving", "driver", "license", "permit", "learner", "theory", "road", "signs", "motorcycle", "motorbike",
  // civic, public service, jobs
  "citizenship", "civics", "police", "constable", "security", "guard", "army", "military", "defense", "navy", "bank", "banking",
  "clerk", "government", "civil", "service", "railway", "recruitment", "job", "jobs",
  // health and care
  "nursing", "nurse", "medical", "health", "healthcare", "pharmacy", "first", "aid", "care", "carer",
  // trades and work
  "electrician", "electrical", "plumber", "plumbing", "carpenter", "carpentry", "welder", "welding", "forklift", "construction",
  "safety", "food", "hygiene", "handler", "alcohol", "fire", "firefighter", "trade", "trades", "apprenticeship",
  "teacher", "teaching", "insurance", "real", "estate", "computer", "programming", "cloud",
]);

/** A term matches at the start of a word; terms of 4+ letters may also match inside one ("theory" in "cartheory"). */
function termIn(term: string, text: string, textWords: string[]): boolean {
  return (FORMS[term] ?? [term]).some((f) => (f.length >= 4 ? text.includes(f) : textWords.some((w) => w.startsWith(f))));
}

const typoBudget = (term: string) => (term.length >= 7 ? 2 : term.length >= 4 ? 1 : 0);

/** How well one term matches a title: exact word 3, word prefix 2, substring 1. */
function titleScore(term: string, titleWords: string[], title: string): number {
  return Math.max(...(FORMS[term] ?? [term]).map((f) => titleScoreOne(f, titleWords, title)));
}

function titleScoreOne(term: string, titleWords: string[], title: string): number {
  if (titleWords.includes(term)) return 3;
  if (titleWords.some((w) => w.startsWith(term))) return 2;
  // Short terms only count at a word start, so "act" never matches "practice".
  return term.length >= 4 && title.includes(term) ? 1 : 0;
}

interface Candidate {
  test: TestCatalogEntry;
  text: string;
  textWords: string[];
  title: string;
  titleWords: string[];
  /** Title plus search aliases: where a test says what it is about, not just mentions it. */
  topic: string;
  topicWords: string[];
}

let CANDIDATES: Candidate[] | null = null;
function candidates(): Candidate[] {
  if (!CANDIDATES) {
    CANDIDATES = TEST_CATALOG.map((test) => {
      const text = haystack(test);
      const title = `${test.shortName} ${test.name}`.toLowerCase();
      const topic = `${title} ${searchAliases(test.id)}`.toLowerCase();
      return { test, text, textWords: words(text), title, titleWords: words(title), topic, topicWords: words(topic) };
    });
  }
  return CANDIDATES;
}

const dmv = () => TEST_CATALOG.find((t) => t.id === "dmv")!;

function testHit(test: TestCatalogEntry): SearchHit {
  return { key: test.id, test, title: test.name, subtitle: test.org, href: test.dashboardHref, region: regionOfTest(test.id) };
}

/** Match state-specific titles too, including short searches such as "texas life". */
function variantTitleHits(terms: string[]): SearchHit[] {
  return EXAM_VARIANTS.flatMap((v) => {
    if (!v.jurisdiction) return [];
    // The whole state name, or its code beside another word ("tx life"): a
    // half-typed name ("nor", "mic", "new") is a guess, not a state.
    const run = nameRun(terms, words(v.jurisdiction.name.toLowerCase()));
    const code = v.jurisdiction.code.toLowerCase();
    const byCode = terms.length > 1 && terms.includes(code);
    if (!(run && run[2]) && !byCode) return [];
    // Candidates often search by an individual paper on a combined landing page.
    const title = [v.name, v.examLabel, v.fullName, ...(v.statePapers ?? []).map((paper) => paper.label)]
      .join(" ").toLowerCase();
    const titleWords = words(title);
    if (!terms.every((t) => (byCode && t === code) || termIn(t, title, titleWords))) return [];
    const test = TEST_CATALOG.find((t) => t.id === v.variantOf);
    return test ? [{ key: v.id, test, title: v.name, subtitle: test.org, href: `${v.slug}/dashboard`, region: regionOfTest(test.id) }] : [];
  });
}

/** DMV states named in the query, e.g. "texas permit test" or "ny dmv". */
const DRIVING = /^(dmv|dps|mvd|bmv|rmv|permit|driving|driver|drivers|license|licence|learners?|written|knowledge|test|practice|exam|free|online|car|road|signs?|state|city)$/;
const DRIVING_WORD = /^(dmv|dps|mvd|bmv|rmv|permit|driving|driver|drivers|license|licence|learners?)$/;

/** Short names people type for a state, beyond its two-letter code. */
const STATE_ALIASES: Record<string, string> = { nyc: "ny", nys: "ny", socal: "ca", norcal: "ca" };

/**
 * Where a state's name sits in the query, as [first term, terms used, whole
 * name typed], or null. Words match in order; the last one may be half typed
 * when it ends the query ("new y", "north car", "calif"), so search-as-you-type
 * finds the state early. Such a match has `false` as its third value.
 */
function nameRun(terms: string[], nameWords: string[]): [number, number, boolean] | null {
  for (let i = 0; i < terms.length; i++) {
    let k = 0;
    while (k < nameWords.length && i + k < terms.length && terms[i + k] === nameWords[k]) k++;
    if (k === nameWords.length) return [i, k, true];
    // The query ends after whole words of the name ("new", "north"): the rest is still to come.
    if (k > 0 && i + k === terms.length && terms.slice(i, i + k).join(" ").length >= 3) return [i, k, false];
    const last = i + k === terms.length - 1;
    if (last && k < nameWords.length && nameWords[k].startsWith(terms[i + k])) {
      const typed = terms.slice(i, i + k + 1).join(" ");
      if (typed.length >= 3) return [i, k + 1, false];
    }
  }
  return null;
}

interface StateHit {
  hit: SearchHit;
  /** Found only by a bare code ("ny", "az") with no driving word, so a test literally named that ranks first. */
  bareCode: boolean;
  /** Found only by a half-typed name ("mic", "nor"): outside the US it ranks after the tests that match. */
  typed?: boolean;
}

function stateHits(rawTerms: string[]): StateHit[] {
  const terms = rawTerms.map((t) => STATE_ALIASES[t] ?? t);
  const drivingWord = terms.some((t) => DRIVING_WORD.test(t));
  const hits: StateHit[] = [];
  for (const s of states) {
    const run = nameRun(terms, s.name.toLowerCase().split(" "));
    // A code ("ny", "nyc", "ca") counts as a whole word on its own or with driving words.
    const code = s.code.toLowerCase();
    const byCode = terms.includes(code);
    if (!run && !byCode) continue;
    // Only a driving search: "texas real estate" or "ny real estate" is not the permit test.
    const rest = terms.filter((t, i) => !(run && i >= run[0] && i < run[0] + run[1]) && t !== code);
    if (rest.every((t) => DRIVING.test(t))) {
      hits.push({
        hit: {
          key: `dmv:${s.code}`,
          test: dmv(),
          title: `${s.name} ${s.dmvName === "DMV" ? "DMV" : `${s.dmvName}`} Permit Test`,
          subtitle: `${s.writtenTestQuestions} questions, ${s.passingScore}% to pass`,
          href: `/dmv/dashboard?state=${s.code}`,
          region: "US",
        },
        bareCode: !run && !drivingWord,
        typed: !!run && !run[2] && !byCode,
      });
    }
  }
  // A bare state name ("washington", "texas practice test"): that state's own
  // versions of the state-sold tests come right after its DMV test.
  const named = hits.filter((h) => !h.bareCode);
  if (named.length === 1 && !named[0].typed && !drivingWord) {
    const code = named[0].hit.key.slice("dmv:".length);
    const versions: StateHit[] = EXAM_VARIANTS.filter((v) => v.jurisdiction?.code === code).flatMap((v) => {
      const test = TEST_CATALOG.find((t) => t.id === v.variantOf);
      return test ? [{ hit: { key: v.id, test, title: v.name, subtitle: test.org, href: `${v.slug}/dashboard`, region: regionOfTest(test.id) }, bareCode: false }] : [];
    });
    return [...hits.slice(0, 4), ...versions];
  }
  return hits.slice(0, 4);
}

// Words a state's driving search needs, for catching one-letter slips ("dmc", "teat").
const DRIVING_TYPO_TARGETS = ["dmv", "test", "exam", "permit", "license", "licence", "driving", "driver", "practice"];

/**
 * Fix a one-letter slip in a driving word when the query also names a state:
 * "california dmc", "ca dmv teat". Words any test uses, and words of a state's
 * name ("west"), are left alone, so a real word is never rewritten. Returns the
 * corrected query, or null when there is nothing to correct.
 */
function correctDrivingTypos(terms: string[]): string | null {
  const known = new Set(candidates().flatMap((c) => c.textWords));
  const stateWords = new Set(states.flatMap((s) => s.name.toLowerCase().split(" ")));
  const fixed = terms.map((t) => {
    if (t.length < 3 || known.has(t) || stateWords.has(t) || DRIVING.test(t) || GENERIC.has(t)) return t;
    return DRIVING_TYPO_TARGETS.find((w) => editDistance(t, w, 1) <= 1) ?? t;
  });
  if (fixed.every((t, i) => t === terms[i]) || stateHits(fixed).length === 0) return null;
  return fixed.join(" ");
}

// Families sold by state (lib/stateFamilies.ts). Each test's state versions live
// outside the catalog (EXAM_VARIANTS), so a search has to name them to reach them.
const STATE_FAMILIES: { id: string; pattern: RegExp; standalone: string[] }[] = STATE_FAMILY_REGISTRY.map((f: StateFamilyEntry) => ({
  id: f.id,
  pattern: f.searchPattern,
  standalone: Object.keys(f.standaloneStates ?? {}),
}));
const INSURANCE_FAMILIES = new Set(["insurance", "pnc"]);

/** Which state-sold families the query is about, however long the sentence around it. */
function familiesIn(q: string): TestCatalogEntry[] {
  // Texas Personal Lines is a separate license listed directly in the catalog.
  if (/\bpersonal lines?\b/.test(q) && /\b(texas|tx)\b/.test(q)) return [];
  // "georgia insurance adjuster" is the adjuster exam, never the agent ones; a public adjuster has a test of its own.
  if (/\badjust[eo]rs?\b/.test(q)) return /\bpublic\b/.test(q) ? [] : TEST_CATALOG.filter((t) => t.id === "adjuster");
  // "ohio title insurance" is the title agent exam, never the life and health or property and casualty ones.
  if (/\btitle (?:insurance|agents?|producers?|examiners?)\b/.test(q)) return TEST_CATALOG.filter((t) => t.id === "titleagent");
  // "insurance" alone means both lines; "life" or "home" picks one.
  const line = /\b(life|health)\b/.test(q) ? "insurance" : /\b(property|casualty|p ?& ?c|auto|home)\b/.test(q) ? "pnc" : null;
  // A state whose exam is its own catalog test (California contractors: the CSLB
  // Law and Business exam) is left to the ordinary search, which finds that test.
  const standalone = (f: (typeof STATE_FAMILIES)[number]) => {
    const state = f.standalone.length > 0 ? familyState(q, new RegExp(f.pattern.source, "g")) : null;
    return state !== null && f.standalone.includes(state.code);
  };
  return STATE_FAMILIES.filter((f) => f.pattern.test(q) && !standalone(f) && (!line || f.id === line || !INSURANCE_FAMILIES.has(f.id)))
    .map((f) => TEST_CATALOG.find((t) => t.id === f.id))
    .filter((t): t is TestCatalogEntry => Boolean(t));
}

/**
 * The state a family search names. Full names match anywhere, longest first
 * ("west virginia" before "virginia"). A two-letter code only counts when it is
 * all that is left of the query, since "in", "or" and "me" are ordinary words.
 */
function familyState(q: string, family: RegExp): { code: string; name: string } | null {
  const named = [...states]
    .sort((a, b) => b.name.length - a.name.length)
    .find((s) => new RegExp(`\\b${s.name.toLowerCase()}\\b`).test(q));
  if (named) return { code: named.code, name: named.name };
  const rest = words(q.replace(family, " ")).filter((t) => !GENERIC.has(t) && !/^(life|health|insurance|property|casualty|and|p|c|public)$/.test(t));
  // "dre exam": California's Department of Real Estate, the body most people mean.
  if (rest.length === 0 && /\bdre\b/.test(q)) return { code: "CA", name: "California" };
  if (rest.length !== 1) return null;
  // "nys notary public exam": New York State's own short name.
  const code = rest[0] === "nys" ? "ny" : rest[0];
  // "real estate in" is someone still typing, not Indiana.
  if (code.length !== 2 || code === "in") return null;
  const coded = states.find((s) => s.code.toLowerCase() === code);
  return coded ? { code: coded.code, name: coded.name } : null;
}

/** "louisiana real estate" opens that state's version; a state we lack still reaches the national test. */
function familySearch(q: string, families: TestCatalogEntry[]): SearchResult | null {
  const pattern = new RegExp(STATE_FAMILIES.filter((f) => families.some((t) => t.id === f.id)).map((f) => f.pattern.source).join("|"), "g");
  const state = familyState(q, pattern);
  if (!state) return null;
  // "texas adjuster" is a test of its own in the catalog, which the ordinary search finds.
  if (families.some((t) => stateFamilyEntry(t.id)?.standaloneStates?.[state.code])) return null;
  const hits: SearchHit[] = families.flatMap((test) => {
    const version = EXAM_VARIANTS.find((v) => v.variantOf === test.id && v.jurisdiction?.code === state.code);
    return version
      ? [{ key: version.id, test, title: version.name, subtitle: test.org, href: `${version.slug}/dashboard`, region: regionOfTest(test.id) }]
      : [];
  });
  if (hits.length > 0) return { hits, fuzzy: false };
  return { hits: families.map(testHit), fuzzy: true, partial: true };
}

/**
 * Search every test in every country. Ranking: how well the terms match the
 * test's name, then the visitor's own country, then worldwide tests, then
 * this week's popularity (`popularity`, test id to answers).
 */
// Schools that use the HSPT ("bishop gorman", "st ignatius college prep"): the
// search shows the HSPT for them, one row per school naming it. A school
// matches when every distinctive word of its name is typed (the last one may
// be half typed) and every other word is in its name, city or state.
const SCHOOL_STOP = new Set([
  "high", "school", "hs", "catholic", "the", "of", "and", "secondary", "college", "preparatory", "prep", "academy", "institute",
  "memorial", "archbishop", "bishop", "cardinal", "father", "hspt", "placement", "entrance", "admission", "admissions", "test", "tests", "exam", "exams", "practice", "for",
]);
/** Words that say the visitor means a school, so even a one-word school name ("cathedral") leads. */
const SCHOOL_WORDS = new Set(["high", "school", "hs", "catholic", "archbishop", "bishop", "cardinal", "father", "hspt", "placement", "entrance", "admission", "admissions", "prep", "academy"]);

// "Mary's", "marys" and "mary" are one word here: a final s is dropped from both sides.
const schoolWords = (s: string) =>
  words(s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/'s\b/g, "").replace(/\bsaint\b/g, "st"))
    .map((w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w));

interface School { name: string; city: string; state: string; nameWords: Set<string>; key: string[]; place: Set<string> }
let SCHOOLS: School[] | null = null;
function schools(): School[] {
  if (!SCHOOLS) {
    SCHOOLS = HSPT_SCHOOLS.map(([name, city, state]) => {
      const nameWords = schoolWords(name);
      const st = states.find((x) => x.code === state);
      return {
        name, city, state,
        nameWords: new Set(nameWords),
        key: nameWords.filter((w) => !SCHOOL_STOP.has(w)),
        place: new Set([...schoolWords(city), state.toLowerCase(), ...(st ? schoolWords(st.name) : [])]),
      };
    });
  }
  return SCHOOLS;
}

const MAX_SCHOOL_HITS = 3;

function schoolHits(query: string): { hits: SearchHit[]; lead: boolean } {
  const all = schoolWords(normalizeQuery(query));
  const terms = all.filter((t) => !SCHOOL_STOP.has(t) && !GENERIC.has(t));
  if (terms.length === 0) return { hits: [], lead: false };
  const last = terms[terms.length - 1];
  const found = schools().filter((s) => {
    if (s.key.length === 0) return false;
    const typed = (w: string) => terms.includes(w) || (w === s.key[s.key.length - 1] && last.length >= 3 && w.startsWith(last));
    if (!s.key.every(typed)) return false;
    return terms.every((t) => s.nameWords.has(t) || s.place.has(t) || (t === last && s.key.some((w) => w.startsWith(t))));
  });
  if (found.length === 0) return { hits: [], lead: false };
  const hspt = TEST_CATALOG.find((t) => t.id === "hspt");
  if (!hspt) return { hits: [], lead: false };
  const lead = found.some((s) => s.key.length >= 2) || all.some((t) => SCHOOL_WORDS.has(t)) || terms.some((t) => found.some((s) => s.place.has(t)));
  const hits = found.slice(0, MAX_SCHOOL_HITS).map((s) => ({
    key: `school:${s.state}:${s.city}:${s.name}`,
    test: hspt,
    title: `HSPT for ${s.name}`,
    subtitle: `${s.city}, ${s.state} · this school uses the HSPT`,
    href: hspt.dashboardHref,
    region: "US" as TestRegion,
  }));
  return { hits, lead };
}

export function searchAllTests(query: string, region: Region, popularity: Record<string, number> = {}): SearchResult {
  const ranked = searchAllTestsLed(query, region, popularity);
  const school = schoolHits(query);
  if (school.hits.length === 0) return ranked;
  const found = ranked.partial || ranked.fuzzy ? [] : ranked.hits;
  if (found.length === 0) return { hits: school.hits, fuzzy: false };
  const rest = found.filter((h) => !(school.lead && h.key === "hspt"));
  const hits = school.lead ? [...school.hits, ...rest] : [...rest, ...school.hits];
  return { hits: hits.slice(0, MAX_HITS), fuzzy: false };
}

function searchAllTestsLed(query: string, region: Region, popularity: Record<string, number> = {}): SearchResult {
  const result = searchAllTestsRanked(query, region, popularity);
  const lead = SEARCH_LEADS[searchIntentKey(query)];
  const at = lead ? result.hits.findIndex((h) => h.key === lead) : -1;
  if (at <= 0) return result;
  return { ...result, hits: [result.hits[at], ...result.hits.slice(0, at), ...result.hits.slice(at + 1)] };
}

function searchAllTestsRanked(query: string, region: Region, popularity: Record<string, number> = {}): SearchResult {
  // "realestate" is how people type it; every test writes "real estate".
  const q = normalizeQuery(query).replace(/\brealestate\b/g, "real estate");
  const allTerms = queryTerms(q);
  if (allTerms.length === 0) return { hits: [], fuzzy: false };
  const specific = allTerms.filter((t) => !GENERIC.has(t));
  const terms = specific.length > 0 ? specific : allTerms;

  const families = familiesIn(q);
  if (families.length > 0) {
    const found = familySearch(q, families);
    if (found) return found;
  }

  const regionRank = (r: TestRegion) => (r === region ? 0 : r === "GLOBAL" ? 1 : 2);

  // A topic search: tests about the topic first (the words in their name or
  // aliases, most words first), the visitor's country first among those,
  // then this week's popularity; tests that only mention it come last.
  if (terms.every((t) => TOPICS.has(t))) {
    const about = (c: Candidate) => terms.filter((t) => termIn(t, c.topic, c.topicWords)).length;
    const hits = candidates()
      .filter((c) => terms.every((t) => termIn(t, c.text, c.textWords)))
      .sort(
        (a, b) =>
          about(b) - about(a) ||
          regionRank(regionOfTest(a.test.id)) - regionRank(regionOfTest(b.test.id)) ||
          (popularity[b.test.id] ?? 0) - (popularity[a.test.id] ?? 0),
      )
      .map((c) => testHit(c.test));
    if (hits.length > 0) return { hits: hits.slice(0, MAX_HITS), fuzzy: false };
  }
  const rank = (list: { c: Candidate; score: number }[]) =>
    list
      .sort(
        (a, b) =>
          b.score - a.score ||
          regionRank(regionOfTest(a.c.test.id)) - regionRank(regionOfTest(b.c.test.id)) ||
          (popularity[b.c.test.id] ?? 0) - (popularity[a.c.test.id] ?? 0),
      )
      .map((x) => testHit(x.c.test));

  const stateMatches = stateHits(allTerms);
  // Outside the US a partial state can also name a country. Give the
  // whole word in "New Zealand" priority over the prefix in "Newborn".
  const country = region !== "US" && terms.length === 1 && stateMatches.some((m) => m.typed)
    ? REGIONS.find((r) => r.name.toLowerCase().startsWith(terms[0] + " "))?.code
    : undefined;
  let exact = candidates()
    .filter((c) => terms.every((t) => termIn(t, c.text, c.textWords)))
    .map((c) => ({
      c,
      score: country && regionOfTest(c.test.id) === country
        ? 3
        : terms.reduce((s, t) => s + titleScore(t, c.titleWords, c.title), 0),
    }));
  // When several tests have the words in their name, one that only has them in
  // its blurb is noise; with only a few name matches, blurb matches still help
  // ("nursing" finds NCLEX, "citizenship" finds Life in the UK).
  // A short term is usually an acronym (SAT, ACT, CNA): any name match beats the blurbs.
  const nameHits = exact.filter((x) => x.score > 0).length;
  const acronym = terms.some((t) => t.length <= 3);
  if (nameHits >= 4 || (acronym && nameHits > 0)) exact = exact.filter((x) => x.score > 0);

  const stateKeys = new Set(stateMatches.map((m) => m.hit.key));
  for (const hit of variantTitleHits(terms)) {
    if (!stateKeys.has(hit.key)) stateMatches.push({ hit, bareCode: false });
  }
  if (exact.length > 0 || stateMatches.length > 0) {
    const drop = (h: SearchHit) => !(stateMatches.length && h.key === "dmv");
    // A bare code goes first unless a test is literally named it ("az" is also AZ-900).
    const named = exact.filter((x) => x.score >= 3 * terms.length);
    const lead = stateMatches.some((m) => m.bareCode) ? rank(named).filter(drop) : [];
    const leadKeys = new Set(lead.map((h) => h.key));
    const tests = rank(exact).filter((h) => drop(h) && !leadKeys.has(h.key));
    // Outside the US a half-typed state name ("nor", "new") is more likely the
    // start of a local test's name: those tests go first.
    const later = region === "US" ? [] : stateMatches.filter((m) => m.typed).map((m) => m.hit);
    const states = stateMatches.filter((m) => !later.includes(m.hit)).map((m) => m.hit);
    return { hits: [...lead, ...states, ...tests, ...later].slice(0, MAX_HITS), fuzzy: false };
  }

  // Try the catalog ID before treating a four-digit exam code as a typo.
  // Accept a space before the number, and require it in the displayed title.
  const code = /^([a-z]+) ?(\d{4})$/.exec(terms.join(" "));
  if (code) {
    const id = code[1] + code[2];
    const match = candidates().find((c) => c.test.id === id && c.titleWords.includes(code[2]));
    if (match) return { hits: [testHit(match.test)], fuzzy: false };
  }

  // "california dmc": a slip in a driving word next to a state.
  const corrected = correctDrivingTypos(allTerms);
  if (corrected) return { ...searchAllTests(corrected, region, popularity), fuzzy: true };

  // Nothing exact: allow a typo or two per word ("cdl permitt", "nclx").
  const fuzzy = candidates()
    .map((c) => {
      let score = 0;
      for (const t of terms) {
        const budget = typoBudget(t);
        if (termIn(t, c.text, c.textWords)) score += 2;
        else if (budget > 0 && c.textWords.some((w) => editDistance(t, w, budget) <= budget)) score += 1;
        else return null;
      }
      return { c, score };
    })
    .filter((x): x is { c: Candidate; score: number } => x !== null);
  if (fuzzy.length > 0 || terms.length < 2) return { hits: rank(fuzzy).slice(0, MAX_HITS), fuzzy: fuzzy.length > 0 };

  // A whole sentence about a state-sold test ("i am taking my real estate exam, how do i..."): that test.
  if (families.length > 0) return { hits: families.map(testHit), fuzzy: true };

  // Several words and no test has them all ("cdl permit"): the tests with the most of them.
  const best = candidates()
    .map((c) => ({ c, score: terms.filter((t) => termIn(t, c.text, c.textWords)).length * 10 + terms.reduce((s, t) => s + titleScore(t, c.titleWords, c.title), 0) }))
    .filter((x) => x.score >= 10);
  const top = Math.max(0, ...best.map((x) => Math.floor(x.score / 10)));
  const partial = best.filter((x) => Math.floor(x.score / 10) === top);
  return { hits: rank(partial).slice(0, MAX_HITS), fuzzy: partial.length > 0, partial: true };
}
