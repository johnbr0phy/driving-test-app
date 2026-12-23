/**
 * Fast build scaffolder: wires a finished v1 bank into the app from one spec file.
 *
 *   npx tsx tools/fastbuild/scaffold.ts tools/next100/<id>/spec.json            # write everything
 *   npx tsx tools/fastbuild/scaffold.ts tools/next100/<id>/spec.json --dry-run  # list what would change
 *   npx tsx tools/fastbuild/scaffold.ts <spec> --no-generators                  # skip the generated JSON
 *
 * It does by script what references/wiring.md in the exam-bank skill does by hand: ExamConfig,
 * unions, bank module, category labels in five dictionaries, light and dark theme, catalog
 * blurb, org, hub group, search aliases, region, mascot, facts, teacher-led lists, the landing
 * (from the standard template; no app/<slug>/ wrappers, the shared app/[slug] routes serve them), the docs/exams notes file, the search
 * test cases and the SEO dates. Then it runs the generators (training parts and bank sizes,
 * exam sources, email palette).
 *
 * Idempotent: every insert is skipped when the exam is already there, so it is safe to rerun
 * after editing the spec (rerunning does not rewrite inserts already made: undo them first, or
 * edit by hand). The whole spec is validated before any file is touched.
 *
 * A native-language exam (spec.language, e.g. "de") gets the same wiring with its own-language
 * ExamConfig (language, locale, english, review), English category names in the dictionaries,
 * and a landing rendered by TranslatedExamLanding from lib/landings/<id>.<lang>.json. Without
 * spec.language nothing here differs from an English exam.
 *
 * v1 exams only. v2 exams still follow docs/claude/v2-engine.md by hand.
 * Spec format: tools/fastbuild/SPEC.md. Example: tools/fastbuild/example.spec.json.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { execFileSync, execSync } from "node:child_process";
import { examIdBaseFor, rangesFromIdBases } from "../../lib/idBlocks";
import { SITE_YEAR } from "../../lib/siteYear";

// ---------- spec ----------
interface Category { key: string; label: string; perTest: number; pool?: number; english?: string }
interface TrainingSet { name: string; categories: string[] }
interface Faq { q: string; a: string }
/** A native-language landing: the content of lib/landings/<id>.<lang>.json (TranslatedLandingContent). */
interface NativeLanding {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  breadcrumb: { home: string; allTests: string; current: string };
  h1: string;
  subtitle: string;
  facts: { h2: string; answer: string; tigertest: string; rows: { label: string; value: string }[]; footnote: string; source?: { name: string; url: string } };
  howItWorks: { h2: string; cards: { h3: string; p: string }[] };
  topics: { h2: string; p: string; items: string[] };
  howToPass: { h2: string; steps: { h3: string; p: string }[] };
  faqTitle: string;
  faqs: Faq[];
  finalCta: { h2: string; p: string };
}
interface EnglishLanding {
  title: string;
  metaDescription: string;
  description: string;
  keywords: string;
  currency: string;
  subtitle: string;
  featureList: string[];
  howTrain: string;
  howTest: string;
  blueprintHeading: string;
  blueprintIntro: string;
  contentAreas: { name: string; weight: string }[];
  studyHeading: string;
  studyTips: { title: string; body: string }[];
  faqHeading: string;
  faqs: Faq[];
  ctaHeading: string;
  ctaText: string;
  /** Teacher-led only: "a truck and transport apprenticeship class" and what they see, "work activities". */
  teachClass?: string;
  teachWhat?: string;
}
interface Spec {
  id: string;
  stateCode: string;
  idBase: number | "auto";
  slug: string;
  landingPath: string;
  bankFile: string;
  sourcesDir: string;
  name: string;
  shortName: string;
  examLabel: string;
  fullName: string;
  questionIdPrefix: string;
  icon: string;
  /** Optional: default 4 tests of 50. A real-length paper may differ (dejagd: 2 tests of 100). */
  testCount?: number;
  questionsPerTest?: number;
  passPct: number | null;
  /** Native-language exam: the bank and all copy below are in this language (never "en"). */
  language?: string;
  locale?: string;
  /** English names for the catalog, /tests, llms.txt, admin and emails. */
  english?: { name: string; shortName: string; fullName: string };
  /** Review state of the base language; "model" unless a native reviewer has signed off. */
  review?: "machine" | "model" | "native";
  blueprintComment: string;
  categories: Category[];
  cyclicTestPools?: Record<string, [number, number][]>;
  trainingSets: TrainingSet[];
  copy: {
    guestPrompt: string;
    trainingHeading?: string;
    trainingSub: string;
    testsHeading: string;
    heroSubs: [string, string, string, string, string];
    sourceLine: string;
    /** Set weight line with {n} and {total}; default "{n} of {total} test questions". */
    weightLabel?: string;
  };
  region: string;
  nonDriving: boolean;
  theme: { hue: number; saturation?: number; lightness?: number; comment: string };
  mascot?: string;
  catalog: { blurb: string; org: string; group: string; aliases: string; searchCases: [string, string][]; related?: string[] };
  /** Optional English share-card copy (lib/shareCardCopy.ts). */
  shareCard?: { title?: string; description: string };
  teacherLed?: string;
  facts: { answer: string; rows: { label: string; value: string }[]; basedOn: string; source?: { name: string; url: string } };
  /** English exams: the standard template's copy. Native-language exams: a NativeLanding. */
  landing: EnglishLanding | NativeLanding;
  buildCommand?: string;
}

const args = process.argv.slice(2);
const specPath = args.find((a) => !a.startsWith("--"));
const DRY = args.includes("--dry-run");
const NO_GEN = args.includes("--no-generators");
if (!specPath) {
  console.error("usage: npx tsx tools/fastbuild/scaffold.ts <spec.json> [--dry-run] [--no-generators]");
  process.exit(2);
}
const spec: Spec = JSON.parse(readFileSync(specPath, "utf8"));
const id = spec.id;
const NATIVE = spec.language;
const TESTS = spec.testCount ?? 4;
const PER_TEST = spec.questionsPerTest ?? 50;
const pool = (c: Category) => c.pool ?? c.perTest * TESTS;
const LANGUAGE_NAMES: Record<string, string> = {
  es: "Spanish", vi: "Vietnamese", ko: "Korean", zh: "Chinese", de: "German", fr: "French", it: "Italian", pl: "Polish", nl: "Dutch",
  pt: "Portuguese", sv: "Swedish", da: "Danish", nb: "Norwegian", fi: "Finnish", hu: "Hungarian", ro: "Romanian", el: "Greek",
};
const langName = NATIVE ? LANGUAGE_NAMES[NATIVE] ?? NATIVE : "English";
const today = new Date().toISOString().slice(0, 10);
// Specs type the year; the pages it writes read it from lib/siteYear.ts.
const year = String(SITE_YEAR);

// ---------- file helpers ----------
const cache = new Map<string, string>();
const changed = new Set<string>();
const read = (p: string) => {
  if (!cache.has(p)) cache.set(p, readFileSync(p, "utf8"));
  return cache.get(p)!;
};
const write = (p: string, s: string) => {
  if (cache.get(p) === s && existsSync(p)) return;
  cache.set(p, s);
  changed.add(p);
};
const log: string[] = [];
const errors: string[] = [];
const fail = (m: string) => errors.push(m);

/** Insert `text` right after the first line matching `anchor`, unless `present` already holds. */
function insertAfter(p: string, anchor: RegExp, text: string, present: RegExp, what: string) {
  const s = read(p);
  if (present.test(s)) return log.push(`skip  ${p}: ${what} already there`);
  const m = anchor.exec(s);
  if (!m) return fail(`${p}: anchor for ${what} not found (${anchor})`);
  const at = s.indexOf("\n", m.index + m[0].length - 1) + 1;
  write(p, s.slice(0, at) + text + s.slice(at));
  log.push(`edit  ${p}: ${what}`);
}

/** Insert `text` right before the first line matching `anchor`. */
function insertBefore(p: string, anchor: RegExp, text: string, present: RegExp, what: string) {
  const s = read(p);
  if (present.test(s)) return log.push(`skip  ${p}: ${what} already there`);
  const m = anchor.exec(s);
  if (!m) return fail(`${p}: anchor for ${what} not found (${anchor})`);
  const at = s.lastIndexOf("\n", m.index) + 1;
  write(p, s.slice(0, at) + text + s.slice(at));
  log.push(`edit  ${p}: ${what}`);
}

function replaceOnce(p: string, find: RegExp, repl: (m: RegExpExecArray) => string, present: RegExp, what: string) {
  const s = read(p);
  if (present.test(s)) return log.push(`skip  ${p}: ${what} already there`);
  const m = find.exec(s);
  if (!m) return fail(`${p}: anchor for ${what} not found (${find})`);
  write(p, s.slice(0, m.index) + repl(m) + s.slice(m.index + m[0].length));
  log.push(`edit  ${p}: ${what}`);
}

function newFile(p: string, content: string) {
  if (existsSync(p)) return log.push(`skip  ${p}: exists`);
  cache.set(p, "");
  write(p, content);
  log.push(`new   ${p}`);
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const q = (s: string) => JSON.stringify(s); // a double-quoted JS string
/** JSX text: & and apostrophes as entities, nothing that JSX would parse. */
/** The typed year becomes ${YEAR}, so the page follows lib/siteYear.ts. */
const yearTemplate = (s: string) =>
  s.includes(year) ? "`" + s.replace(/[`\\]|\$\{/g, "\\$&").replaceAll(year, "${YEAR}") + "`" : q(s);
const yearTokens = (l: NativeLanding): NativeLanding => {
  const token = (s: string) => s.replaceAll(year, "{year}");
  return { ...l, metaTitle: token(l.metaTitle), h1: token(l.h1), keywords: token(l.keywords) };
};
const jsx = (s: string) => {
  if (/[{}<>]/.test(s)) fail(`JSX text may not contain { } < >: ${s.slice(0, 60)}`);
  return s.replace(/&/g, "&amp;").replace(/'/g, "&apos;");
};
const pascal = id.charAt(0).toUpperCase() + id.slice(1);

const poolOf = (key: string) => {
  const c = spec.categories.find((x) => x.key === key);
  return c ? pool(c) : 0;
};

// ---------- validation ----------
/** The extra rules of a native-language exam (wiring.md, "Native-language exam"). */
function validateNative() {
  const lang = NATIVE!;
  const union = read("i18n/index.ts").split("\n").find((l) => l.startsWith("export type Language")) ?? "";
  if (lang === "en" || !union.includes(`'${lang}'`)) fail(`language "${lang}" must be a non-English value of Language (i18n/index.ts); leave it out for an English exam`);
  // The per-language tables a native exam's pages read. A language missing from one is a new
  // language: add it by hand first (wiring.md), the scaffolder does not invent UI strings.
  const tables: [string, RegExp, string][] = [
    ["lib/examUi.ts", new RegExp(`^const EXAM_UI: .*[{ ,]${lang}[,: }]`, "m"), "EXAM_UI"],
    ["lib/exams.ts", new RegExp(`^  ${lang}: \\(n\\) => `, "m"), "TEST_SET_NAMES"],
    [".claude/skills/exam-bank/scripts/validate_bank.py", new RegExp(`^    "${lang}": \\(`, "m"), "LANG_RULES"],
  ];
  for (const [file, re, what] of tables) if (!re.test(read(file))) fail(`language "${lang}" is not in ${what} (${file}); add the language by hand first`);
  if (!existsSync(`i18n/${lang}.ts`)) fail(`i18n/${lang}.ts is missing; add the interface language first`);
  if (!spec.locale || !new RegExp(`^${lang}-[A-Z]{2}$`).test(spec.locale)) fail(`locale must look like "${lang}-XX" (got ${spec.locale})`);
  const e = spec.english;
  if (!e?.name || !e.shortName || !e.fullName) fail("english needs name, shortName and fullName (the English names for the catalog, /tests and llms.txt)");
  for (const c of spec.categories) if (!c.english) fail(`category ${c.key} needs "english": its English name for the i18n dictionaries`);
  if (!spec.copy.trainingHeading) fail(`copy.trainingHeading is needed in ${langName} (the default is English)`);
  if (!spec.copy.weightLabel?.includes("{n}")) fail(`copy.weightLabel is needed in ${langName}, with {n} and optionally {total}`);
  if (spec.review && !["machine", "model", "native"].includes(spec.review)) fail('review is "machine", "model" or "native"');
  // Landing: /<country or language>/<slug>, under a layout that sets the page language.
  const seg = spec.landingPath.split("/").filter(Boolean);
  if (seg.length !== 2) fail(`landingPath of a native exam is /<country>/<slug> (got ${spec.landingPath})`);
  else if (!existsSync(`app/${seg[0]}/layout.tsx`)) fail(`app/${seg[0]}/layout.tsx is missing: a landing under /${seg[0]} needs a layout that sets the page language`);
  const L = spec.landing as NativeLanding;
  const need: [string, unknown][] = [
    ["metaTitle", L.metaTitle], ["metaDescription", L.metaDescription], ["keywords", L.keywords], ["h1", L.h1], ["subtitle", L.subtitle],
    ["breadcrumb.home", L.breadcrumb?.home], ["breadcrumb.allTests", L.breadcrumb?.allTests], ["breadcrumb.current", L.breadcrumb?.current],
    ["facts.h2", L.facts?.h2], ["facts.answer", L.facts?.answer], ["facts.tigertest", L.facts?.tigertest], ["facts.footnote", L.facts?.footnote],
    ["howItWorks.h2", L.howItWorks?.h2], ["topics.h2", L.topics?.h2], ["topics.p", L.topics?.p], ["howToPass.h2", L.howToPass?.h2],
    ["faqTitle", L.faqTitle], ["finalCta.h2", L.finalCta?.h2], ["finalCta.p", L.finalCta?.p],
  ];
  for (const [k, v] of need) if (typeof v !== "string" || !v.trim()) fail(`landing.${k} is missing (native landing: the fields of lib/landings/<id>.<lang>.json)`);
  if (typeof L.metaTitle === "string" && !L.metaTitle.includes(year)) fail(`landing.metaTitle has ${year}`);
  if (!(L.facts?.rows?.length >= 3)) fail("landing.facts.rows needs at least 3");
  if (L.facts?.source && !/^https:\/\//.test(L.facts.source.url ?? "")) fail("landing.facts.source.url is a full https URL");
  if (L.howItWorks?.cards?.length !== 2) fail("landing.howItWorks.cards needs 2 (training, tests)");
  if (!(L.topics?.items?.length >= 1)) fail("landing.topics.items lists the official content areas");
  if (!(L.howToPass?.steps?.length >= 3)) fail("landing.howToPass.steps needs at least 3");
  if (!(L.faqs?.length >= 5)) fail("landing.faqs needs at least 5");
  for (const k of ["title", "description", "featureList", "contentAreas", "studyTips"])
    if (k in (spec.landing as object)) fail(`landing.${k} belongs to the English template; a native landing uses the lib/landings fields (SPEC.md)`);
}

function validate() {
  if (!/^[a-z][a-z0-9]{2,15}$/.test(id)) fail(`id "${id}" must be lowercase letters and digits`);
  if (!/^[A-Z0-9]{2,14}$/.test(spec.stateCode)) fail(`stateCode "${spec.stateCode}" must be upper case`);
  if (!spec.slug.startsWith("/") || !spec.landingPath.startsWith("/")) fail("slug and landingPath start with /");
  if (!NATIVE && !spec.landingPath.endsWith("-practice-test")) fail("landingPath ends with -practice-test");
  if (!spec.questionIdPrefix.endsWith("-")) fail("questionIdPrefix ends with -");
  const keys = spec.categories.map((c) => c.key);
  if (new Set(keys).size !== keys.length) fail("duplicate category keys");
  const perTest = spec.categories.reduce((n, c) => n + c.perTest, 0);
  if (perTest !== PER_TEST) fail(`category perTest counts sum to ${perTest}, not ${PER_TEST}`);
  const inSets = spec.trainingSets.flatMap((t) => t.categories);
  for (const k of keys) if (inSets.filter((x) => x === k).length !== 1) fail(`category ${k} must be in exactly one training set`);
  for (const k of inSets) if (!keys.includes(k)) fail(`training set names unknown category ${k}`);
  // Every dashboard needs at least eight completable steps (CLAUDE.md): sets plus the 4 tests.
  if (spec.trainingSets.length + TESTS < 8)
    fail(`dashboard has ${spec.trainingSets.length + TESTS} steps (${spec.trainingSets.length} sets + ${TESTS} tests); it needs at least 8`);
  for (const t of spec.trainingSets) {
    const size = t.categories.reduce((n, k) => n + poolOf(k), 0);
    if (size < 20 || size > 60) log.push(`warn  training set "${t.name}" has ${size} questions (aim for 35 to 60)`);
  }
  if (spec.copy.heroSubs.length !== 5) fail("copy.heroSubs needs 5 lines");
  if (NATIVE) validateNative();
  else {
    const L = spec.landing as EnglishLanding;
    if (!L.subtitle.endsWith("Free to start, no account needed.")) fail('landing.subtitle must end "Free to start, no account needed."');
    if (!/^Free .* Practice Test/.test(L.title) || !L.title.includes(year)) fail(`landing.title starts "Free ... Practice Test" and has ${year}`);
    if (L.faqs.length < 5) fail("landing.faqs needs at least 5");
    if (L.studyTips.length !== 4) fail("landing.studyTips needs 4");
    for (const k of ["language", "locale", "english", "review"] as const)
      if (spec[k] !== undefined) fail(`${k} is only for a native-language exam: set language too`);
  }
  const all = JSON.stringify(spec);
  if (all.includes("\u2014")) fail("em dash in spec");
  // (a native landing's facts.tigertest is a field name, not copy)
  if (/TigerTest|tigertest(?!\.io)/.test(all.replace(/tigertest\.io/g, "").replace(/"tigertest":/g, ""))) fail('write the brand as "Tigertest"');
  if (/\b(guaranteed|you will pass)\b/i.test(all)) fail("no pass guarantees in copy");

  // Repo checks
  const exams = read("lib/exams.ts");
  const iconUnion = /^\s*icon: ("[^;]+);/m.exec(exams)?.[1] ?? "";
  if (!iconUnion.includes(`"${spec.icon}"`)) fail(`icon "${spec.icon}" is not in the ExamConfig icon union; pick an existing one`);
  const mine = new RegExp(`const ${id}: ExamConfig`).test(exams);
  if (!mine && (exams.split("\n").find((l) => l.startsWith("export type ExamId")) ?? "").includes(`"${id}"`))
    fail(`exam id ${id} is already taken`);
  const types = read("types/index.ts");
  if (!mine) {
    for (const k of keys) if (types.includes(`| "${k}"`)) fail(`category key ${k} already exists in types/index.ts`);
    if (new RegExp(`"${spec.stateCode}"`).test(types.split("\n").find((l) => l.startsWith("export type QuestionType")) ?? ""))
      fail(`stateCode ${spec.stateCode} already used`);
  }
  const groups = read("lib/testCatalog.ts");
  if (!groups.includes(`{ title: ${q(spec.catalog.group)}, ids: [`)) fail(`hub group "${spec.catalog.group}" not found in lib/testCatalog.ts GROUPS`);
  if (!existsSync(spec.bankFile)) fail(`bank ${spec.bankFile} does not exist yet; build it first`);
  else {
    const bank = JSON.parse(readFileSync(spec.bankFile, "utf8")) as { category: string; type: string }[];
    for (const c of spec.categories) {
      const n = bank.filter((x) => x.category === c.key).length;
      if (n !== pool(c)) fail(`bank has ${n} ${c.key} questions, spec needs ${pool(c)}`);
    }
    if (bank.some((x) => x.type !== spec.stateCode)) fail(`every bank row needs type ${spec.stateCode}`);
  }
  if (!existsSync(join(spec.sourcesDir, "sources.md"))) fail(`${spec.sourcesDir}/sources.md is missing`);
  if (!new RegExp(`\\b${spec.region}\\b`).test(read("lib/region.ts"))) fail(`region ${spec.region} unknown`);
}

// ---------- theme ----------
type HSL = [number, number, number];
function lum([h, s, l]: HSL) {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  const lin = [f(0), f(8), f(4)].map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}
const whiteContrast = (c: HSL) => 1.05 / (lum(c) + 0.05);
const fmt = ([h, s, l]: HSL) => `${+h.toFixed(1)} ${+s.toFixed(1)}% ${+l.toFixed(1)}%`;

function themeBlock(): string {
  let h = spec.theme.hue;
  let s = spec.theme.saturation ?? 70;
  let l = spec.theme.lightness ?? 30;
  // Hue clash rule (CLAUDE.md): within 8 degrees of another theme, differ by 15+ saturation or 8+ lightness.
  const css = read("app/globals.css").split("/* Dark mode.")[0];
  const others: Array<[string, number, number, number]> = [];
  for (const m of css.matchAll(/\[data-theme="([^"]+)"\]\s*\{[^}]*?--brand:\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%/g)) {
    if (m[1] !== id) others.push([m[1], +m[2], +m[3], +m[4]]);
  }
  const clash = (ch: number, cs: number, cl: number) =>
    others.find(([, oh, os, ol]) => {
      const dh = Math.min(Math.abs(oh - ch), 360 - Math.abs(oh - ch));
      return dh <= 8 && Math.abs(os - cs) < 15 && Math.abs(ol - cl) < 8;
    });
  const ok = (ch: number, cs: number, cl: number) => whiteContrast([ch, cs, cl]) >= 4.6 && !clash(ch, cs, cl);
  if (!ok(h, s, l)) {
    // Dec 2026: with 650+ themes most runs hit a clash, and each was fixed by hand in the spec
    // (#1122, #1124, #1138, #1146, #1164). Take the nearest free slot instead: the spec's hue
    // first at other saturations and lightnesses, then neighbouring hues.
    const wanted = `${h} ${s}% ${l}%`;
    const hit = clash(h, s, l)?.[0] ?? "white-text contrast";
    let found: HSL | null = null;
    // Lively colours first, at any hue; near-black and grey only when nothing else is free
    // (Dec 7 2026: three of six themes came out at 25% 14% because the spec's hue was tried
    // at every saturation and lightness before a neighbouring hue).
    // Fine steps since Dec 8 2026: the coarse grid ran out at 676 themes (nycfood). At 677 themes
    // about 27 lively and 66 slots in all were left; after that the clash rule itself must change.
    const steps = (from: number, to: number, by: number) => Array.from({ length: Math.floor((to - from) / by) + 1 }, (_, i) => from + i * by);
    const tiers: Array<[number[], number[]]> = [
      [[s, 70, 55, 85, ...steps(45, 100, 5)], [l, 30, 26, 34, 22, 38, ...steps(20, 60, 2)]],
      [steps(20, 100, 5), steps(12, 60, 2)],
    ];
    search: for (const [sats, lights] of tiers) {
      for (let dh = 0; dh <= 180; dh += 1) {
        for (const sign of dh === 0 ? [1] : [1, -1]) {
          const ch = (((h + sign * dh) % 360) + 360) % 360;
          for (const cs of sats) {
            for (const cl of lights) {
              if (ok(ch, cs, cl)) {
                found = [ch, cs, cl];
                break search;
              }
            }
          }
        }
      }
    }
    if (!found) fail(`theme: no free slot near hue ${h} (clashes with ${hit})`);
    else {
      [h, s, l] = found;
      spec.theme.hue = h;
      console.log(`theme: ${wanted} was taken (${hit}); using ${fmt(found)}`);
    }
  }
  const brand: HSL = [h, s, l];
  const c = (x: HSL) => fmt(x);
  return [
    `  /* ${spec.theme.comment} */`,
    `  [data-theme="${id}"] {`,
    `    --brand: ${c(brand)};`,
    `    --brand-foreground: 0 0% 100%;`,
    `    --brand-light: ${c([h, 40, 96])};`,
    `    --brand-hover: ${c([h, s, Math.max(l - 4, 5)])};`,
    `    --brand-dark: ${c([h, s, Math.max(l - 6, 5)])};`,
    `    --brand-darker: ${c([h, Math.max(s - 5, 0), Math.max(l - 9, 4)])};`,
    `    --brand-muted: ${c([h, 30, 68])};`,
    `    --brand-border: ${c([h, 30, 80])};`,
    `    --brand-border-light: ${c([h, 25, 90])};`,
    `    --brand-gradient-to: ${c([(h + 350) % 360, 40, 96])};`,
    `  }`,
    ``,
  ].join("\n") + "\n";
}

// ---------- pieces ----------
function examConfig(idBase: number): string {
  const weight = spec.copy.weightLabel ?? "{n} of {total} test questions";
  const sets = spec.trainingSets.map((t, i) => {
    const size = t.categories.reduce((n, k) => n + poolOf(k), 0);
    const per = t.categories.reduce((n, k) => n + spec.categories.find((c) => c.key === k)!.perTest, 0);
    const label = weight.replace("{n}", String(per)).replace("{total}", String(PER_TEST));
    return `    { setNumber: ${i + 1}, id: ${idBase + i + 1}, name: ${q(t.name)}, categories: [${t.categories.map(q).join(", ")}], size: ${size}, weightLabel: ${q(label)} },`;
  });
  const native = NATIVE
    ? `  language: ${q(NATIVE)},
  locale: ${q(spec.locale!)},
  english: {
    name: ${q(spec.english!.name)},
    shortName: ${q(spec.english!.shortName)},
    fullName: ${q(spec.english!.fullName)},
  },
  review: { ${NATIVE}: ${q(spec.review ?? "model")} },
`
    : "";
  const comment = spec.blueprintComment.match(/.{1,96}(\s|$)/g)!.map((l) => `  // ${l.trim()}`).join("\n");
  return `const ${id}: ExamConfig = {
  id: ${q(id)},
  stateCode: ${q(spec.stateCode)},
  idBase: ${idBase},
  slug: ${q(spec.slug)},
  landingPath: ${q(spec.landingPath)},
  name: ${q(spec.name)},
  shortName: ${q(spec.shortName)},
  examLabel: ${q(spec.examLabel)},
  fullName: ${q(spec.fullName)},
  questionIdPrefix: ${q(spec.questionIdPrefix)},
  icon: ${q(spec.icon)},
  testCount: ${TESTS},
  questionsPerTest: ${PER_TEST},
  passPct: ${spec.passPct},
${native}${comment}
${spec.cyclicTestPools ? `  cyclicTestPools: ${JSON.stringify(spec.cyclicTestPools)},\n` : ""}  blueprint: {
${spec.categories.map((c) => `    ${c.key}: ${c.perTest},`).join("\n")}
  },
  trainingSets: [
${sets.join("\n")}
  ],
  categoryLabels: {
${spec.categories.map((c) => `    ${c.key}: ${q(c.label)},`).join("\n")}
  },
  copy: {
    guestPrompt: ${q(spec.copy.guestPrompt)},
    trainingHeading: ${q(spec.copy.trainingHeading ?? "Train by topic")},
    trainingSub: ${q(spec.copy.trainingSub)},
    testsHeading: ${q(spec.copy.testsHeading)},
    heroSubs: [
${spec.copy.heroSubs.map((s) => `      ${q(s)},`).join("\n")}
    ],
    sourceLine: ${q(spec.copy.sourceLine)},
    analyticsKey: ${q(id)},
  },
};
// IDs: tests ${idBase + 1}-${idBase + TESTS}, sets ${idBase + 1}-${idBase + spec.trainingSets.length} (fast build ${today}).
// Dashboard: ${spec.trainingSets.length} sets + ${TESTS} tests = ${spec.trainingSets.length + TESTS} steps.

`;
}

/** A native-language landing: the three-line TranslatedExamLanding page over lib/landings/<id>.<lang>.json. */
function nativeLanding(): string {
  return `import "@/lib/banks/${id}";
import type { Metadata } from "next";
import content from "@/lib/landings/${id}.${NATIVE}.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("${id}", "${NATIVE}", c);

export default function Page() {
  return <TranslatedExamLanding examId="${id}" lang="${NATIVE}" content={c} samples related />;
}
`;
}

function landing(): string {
  const L = spec.landing as EnglishLanding;
  const dash = `${spec.slug}/dashboard`;
  const faqLd = L.faqs
    .map(
      (f) => `        {
          "@type": "Question",
          name: ${q(f.q)},
          acceptedAnswer: {
            "@type": "Answer",
            text: ${q(f.a)},
          },
        },`,
    )
    .join("\n");
  const faqJsx = L.faqs
    .map(
      (f) => `          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">${jsx(f.q)}</h3>
            <p className="text-gray-600 dark:text-gray-300">
              ${jsx(f.a)}
            </p>
          </div>`,
    )
    .join("\n");
  const tips = L.studyTips
    .map(
      (t, i) => `            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">${i + 1}. ${jsx(t.title)}</h3>
              <p>
                ${jsx(t.body)}
              </p>
            </div>`,
    )
    .join("\n");
  const teach = spec.teacherLed
    ? ` Instructors running ${jsx(L.teachClass ?? "a class")} can assign Tigertest at{" "}
                <Link href="/teach" className="text-brand-dark hover:text-brand-darker underline">tigertest.io/teach</Link>
                {" "}and see which ${jsx(L.teachWhat ?? "topics")} the class misses most.`
    : "";
  const h1 = L.title.replace(/ - .*$/, "");
  return `import "@/lib/banks/${id}";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { Metadata } from "next";
import Image from "next/image";
${spec.teacherLed ? 'import Link from "next/link";\n' : ""}import { getTigerAsset } from "@/lib/tigerAssets";
import { Smartphone, Monitor } from "lucide-react";
import { ExamLandingHero, ExamLandingCTA } from "@/components/exam/ExamLandingHero";
import { ExamFacts } from "@/components/exam/ExamFacts";
import { ExamRelatedTests } from "@/components/exam/ExamRelatedTests";
import { ExamClassFaq, classFaqJsonLd } from "@/components/exam/ExamClassFaq";
import { SITE_URL } from "@/lib/siteUrl";
import { examYear } from "@/lib/siteYear";
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { examOffers } from "@/lib/examSeo";

// Generated by tools/fastbuild/scaffold.ts from ${specPath}. Edit the spec and regenerate, or edit here.
const siteUrl = SITE_URL;
const path = ${q(spec.landingPath)};

const YEAR = examYear("${id}");
const title = ${yearTemplate(L.title)};
const metaDescription =
  ${q(L.metaDescription)};
const description =
  ${q(L.description)};

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    ${yearTemplate(L.keywords)},
  alternates: {
    canonical: \`\${siteUrl}\${path}\`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: \`\${siteUrl}\${path}\`,
    images: [{ url: shareImageUrl(${q(id)}), width: 1200, height: 630, alt: ${q(`Tigertest ${spec.name.replace(/ Practice Test$/, "")} practice test`)} }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl(${q(id)})],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: ${q(`Tigertest - ${spec.name}`)},
      description,
      url: \`\${siteUrl}\${path}\`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers(${q(id)}, ${q(L.currency)}),
      featureList: [
${L.featureList.map((f) => `        ${q(f)},`).join("\n")}
      ],
      publisher: { "@id": \`\${siteUrl}/#organization\` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
${faqLd}
        classFaqJsonLd(${q(id)}),
      ],
    },
  ],
};

const contentAreas = [
${L.contentAreas.map((a) => `  { name: ${q(a.name)}, weight: ${q(a.weight)} },`).join("\n")}
];

export default function ${pascal}LandingPage() {
  return (
    <div data-theme="${id}" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            ${jsx(h1).replaceAll(year, "{YEAR}")}
          </h1>
          <ExamLandingHero
            dashboardHref=${q(dash)}
            shortName=${q(spec.shortName)}
            subtitle=${q(L.subtitle)}
            shots={{ mobile: "/landing/${id}-mobile.png", desktop: "/landing/${id}-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="${id}" />
      {/* How it works */}
      <div id="how-it-works" className="max-w-5xl mx-auto px-6 pt-8 pb-16 md:pt-12 md:pb-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-16">
          How It Works
        </h2>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div className="relative pt-8">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 bg-white dark:bg-gray-900 border-2 border-brand-border-light rounded-full flex items-center justify-center shadow-sm">
              <Smartphone className="w-7 h-7 text-brand-dark" />
            </div>
            <div className="bg-gray-50 dark:bg-gray-950 rounded-2xl p-8 pt-12 text-center">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">Train, Then Test</h3>
              <p className="text-gray-600 dark:text-gray-300">
                ${jsx(L.howTrain)}
              </p>
            </div>
          </div>
          <div className="relative pt-8">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 rounded-full flex items-center justify-center shadow-sm">
              <Monitor className="w-7 h-7 text-gray-500 dark:text-gray-400" />
            </div>
            <div className="bg-gray-50 dark:bg-gray-950 rounded-2xl p-8 pt-12 text-center">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">Practice Tests</h3>
              <p className="text-gray-600 dark:text-gray-300">
                ${jsx(L.howTest)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Blueprint */}
      <div className="bg-gray-50 dark:bg-gray-950 py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">
                ${jsx(L.blueprintHeading)}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                ${jsx(L.blueprintIntro)}${teach}
              </p>
              <div className="space-y-3">
                {contentAreas.map((area) => (
                  <div key={area.name} className="flex items-center justify-between bg-white dark:bg-gray-900 rounded-lg px-4 py-3 border border-gray-200 dark:border-gray-800">
                    <span className="font-medium text-gray-900 dark:text-gray-50">{area.name}</span>
                    <span className="text-brand-dark font-semibold">{area.weight}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-shrink-0">
              <Image
                src={getTigerAsset("${id}", 3)}
                alt="Tigertest mascot"
                width={180}
                height={180}
                className="w-32 md:w-44"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Feedback */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24 text-center">
        <div className="bg-brand-light border border-brand-border-light rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4">Help Make Tigertest Better</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-xl mx-auto">
            Have an idea, a topic you&apos;d like covered, or a question that could be clearer? We read every message and use it to improve every test.
          </p>
          <a
            href="https://johnbrophy.net/#contact"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand text-white px-6 py-3 rounded-xl font-medium hover:bg-brand-hover transition-colors"
          >
            Share Feedback
          </a>
        </div>
      </div>

      {/* Study guide */}
      <div className="bg-gray-50 dark:bg-gray-950 py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
            ${jsx(L.studyHeading)}
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
${tips}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          ${jsx(L.faqHeading)}
        </h2>
        <div className="space-y-8">
${faqJsx}
          <ExamClassFaq examId="${id}" />
        </div>
      </div>

      <ExamSampleQuestions examId="${id}" />

      <ExamRelatedTests examId="${id}" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">${jsx(L.ctaHeading)}</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">${jsx(L.ctaText)}</p>
          <ExamLandingCTA dashboardHref=${q(dash)} />
        </div>
      </div>
    </div>
  );
}
`;
}

// No app/<slug>/ folder: the shared app/[slug] routes serve every exam's
// /<slug> redirect, dashboard, stats, drill, test, results and practice pages
// (lib/examAppRoute.ts), found by the config's slug.

function factsEntry(): string {
  const F = spec.facts;
  return `  ${id}: {
    answer:
      ${q(F.answer)},
    rows: [
${F.rows.map((r) => `      { label: ${q(r.label)}, value: ${q(r.value)} },`).join("\n")}
    ],
    basedOn: ${q(F.basedOn)},
${F.source ? `    source: { name: ${q(F.source.name)}, url: ${q(F.source.url)} },\n` : ""}  },
`;
}

function docsNote(idBase: number): string {
  const pools = spec.categories.map((c) => `${c.label.toLowerCase()} ${pool(c)}`).join(", ");
  const per = spec.categories.map((c) => `${c.key} ${c.perTest}`).join(", ");
  const total = spec.categories.reduce((n, c) => n + pool(c), 0);
  const native = NATIVE
    ? `${spec.english!.name}, native ${langName} exam, \`language: "${NATIVE}"\`, \`locale: "${spec.locale}"\`, English names in \`english\`, \`review: { ${NATIVE}: "${spec.review ?? "model"}" }\`, `
    : "";
  const landingFrom = NATIVE ? ` from \`lib/landings/${id}.${NATIVE}.json\`` : "";
  const written = NATIVE ? ` written in ${langName}` : "";
  const tests = TESTS === 4 && PER_TEST === 50 ? "" : ` (${TESTS} of ${PER_TEST} questions)`;
  return `- **${spec.name.replace(/ Practice Test$/, "")}** (\`${id}\`, ${native}${spec.region}, \`${spec.slug}/*\`, landing \`${spec.landingPath}\`${landingFrom}): \`${spec.bankFile}\` (${total} original questions${written}: ${pools}). Tests ${idBase + 1}-${idBase + TESTS}${tests}, sets ${idBase + 1}-${idBase + spec.trainingSets.length} (${spec.trainingSets.map((t) => t.name).join("; ")}). State code \`${spec.stateCode}\`, prefix \`${spec.questionIdPrefix}\`, ${spec.passPct == null ? "raw scores only" : `pass ${spec.passPct}%`}. Per test: ${per}. Blueprint: ${spec.blueprintComment} Sources: \`${spec.sourcesDir}/sources.md\`. Build: \`${spec.buildCommand ?? `python3 -I tools/fastbuild/build_bank.py ${spec.sourcesDir}`}\`. Hub group "${spec.catalog.group}". Theme \`[data-theme="${id}"]\` hue ${spec.theme.hue}${spec.mascot ? `, mascot borrowed from \`${spec.mascot}\`` : ""}. Wired with tools/fastbuild/scaffold.ts on ${today}.\n`;
}

// ---------- run ----------
validate();
if (!DRY) {
  // Check the exact rendered bank again before making the first wiring change.
  execFileSync("python3", ["-I", "tools/evidence/verify.py", "scaffold", spec.bankFile], { stdio: "inherit" });
}
let idBase: number;
if (spec.idBase === "auto") {
  // A block from a hash of the exam id (lib/idBlocks.ts), so a parallel build on another
  // branch gets a different one. Every idBase and setIdBase here counts as a taken block.
  const bases = [...read("lib/exams.ts").matchAll(/"?(?:idBase|setIdBase)"?: (\d+),/g)].map((m) => +m[1]);
  const existing = new RegExp(`const ${id}: ExamConfig = \\{[\\s\\S]*?idBase: (\\d+),`).exec(read("lib/exams.ts"));
  idBase = existing ? +existing[1] : examIdBaseFor(id, rangesFromIdBases(bases));
} else idBase = spec.idBase;
const theme = themeBlock();
const landingSrc = NATIVE ? nativeLanding() : landing();

if (errors.length) {
  console.error("Spec failed, nothing written:\n" + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}

// lib/exams.ts
replaceOnce("lib/exams.ts", /^export type ExamId = /m, (m) => `${m[0]}"${id}" | `, new RegExp(`^export type ExamId = .*"${id}"`, "m"), "ExamId");
insertBefore("lib/exams.ts", /^const htl: ExamConfig/m, examConfig(idBase), new RegExp(`^const ${id}: ExamConfig`, "m"), "ExamConfig");
replaceOnce("lib/exams.ts", /^export const EXAMS: ExamConfig\[\] = \[/m, (m) => `${m[0]}${id}, `, new RegExp(`^export const EXAMS: ExamConfig\\[\\] = \\[.*\\b${id}\\b`, "m"), "EXAMS");

// bank module
newFile(`lib/banks/${id}.ts`, `import { Question } from "@/types";
import ${id}Questions from "@/${spec.bankFile.replace(/\.json$/, ".json")}";
import { registerExamBanks } from "@/lib/examData";

// The ${spec.shortName} bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ${id}: ${id}Questions as Question[] });
`);
{
  const p = "lib/banks/all.ts";
  const s = read(p);
  if (s.includes(`import "./${id}";`)) log.push(`skip  ${p}: import already there`);
  else {
    const last = s.lastIndexOf('import "./');
    const at = s.indexOf("\n", last) + 1;
    write(p, s.slice(0, at) + `import "./${id}";\n` + s.slice(at));
    log.push(`edit  ${p}: import`);
  }
}

// types and dictionaries
replaceOnce("types/index.ts", /^export type QuestionType = /m, (m) => `${m[0]}"${spec.stateCode}" | `, new RegExp(`^export type QuestionType = .*"${spec.stateCode}"`, "m"), "QuestionType");
insertAfter(
  "types/index.ts",
  /^export type QuestionCategory =\n/m,
  `  // ${NATIVE ? spec.english!.name : spec.shortName} (${id})\n` + spec.categories.map((c) => `  | "${c.key}"\n`).join(""),
  new RegExp(`\\| "${spec.categories[0].key}"`),
  "QuestionCategory",
);
for (const lang of ["en", "es", "ko", "vi", "zh"]) {
  insertAfter(
    `i18n/${lang}.ts`,
    /^  categories: \{\n/m,
    spec.categories.map((c) => `    ${c.key}: ${q(c.english ?? c.label)},\n`).join(""),
    new RegExp(`^    ${spec.categories[0].key}: `, "m"),
    "category labels",
  );
}

// theme (light, then dark generated by the site's own script)
insertBefore("app/globals.css", /^  \/\* Dark mode\. Tokens follow/m, theme, new RegExp(`^  \\[data-theme="${id}"\\]`, "m"), "light theme");
if (!DRY) {
  writeFileSync("app/globals.css", read("app/globals.css"));
  const dark = execSync("python3 -I tools/gen_dark_brand_css.py", { encoding: "utf8" });
  const block = new RegExp(`  \\.dark \\[data-theme="${id}"\\] \\{[^}]*\\}`).exec(dark)?.[0];
  if (!block) fail("dark theme block not generated");
  else insertBefore("app/globals.css", /^  \.dark \[data-theme="/m, block + "\n\n", new RegExp(`^  \\.dark \\[data-theme="${id}"\\]`, "m"), "dark theme");
}

// catalog
insertAfter("lib/testCatalog.ts", /^const EXAM_BLURBS: Record<string, string> = \{\n/m, `  ${id}: ${q(spec.catalog.blurb)},\n`, new RegExp(`^  ${id}: `, "m"), "blurb");
replaceOnce("lib/testCatalog.ts", /^const EXAM_ORG: Record<string, string> = \{ /m, (m) => `${m[0]}${id}: ${q(spec.catalog.org)}, `, new RegExp(`^const EXAM_ORG: .*[{,] ${id}: `, "m"), "org");
replaceOnce(
  "lib/testCatalog.ts",
  new RegExp(`(\\{ title: ${esc(q(spec.catalog.group))}, ids: \\[[^\\]]*)\\]`),
  (m) => `${m[1]}, "${id}"]`,
  new RegExp(`\\{ title: ${esc(q(spec.catalog.group))}, ids: \\[[^\\]]*"${id}"`),
  "hub group",
);
insertAfter("lib/testCatalog.ts", /^const SEARCH_ALIASES: Record<string, string> = \{\n/m, `  ${id}: ${q(spec.catalog.aliases)},\n`, new RegExp(`^  ${id}: ${esc(q(spec.catalog.aliases).slice(0, 20))}`, "m"), "search aliases");
insertAfter(
  "tests/test-search-aliases.test.cjs",
  /^const CASES = \[\n/m,
  spec.catalog.searchCases.map(([s, r]) => `  [${q(s)}, ${q(r)}, ${q(id)}],\n`).join(""),
  new RegExp(`, "${id}"\\],`),
  "search test cases",
);

if (spec.catalog.related?.length)
  insertAfter("lib/testCatalog.ts", /^const RELATED_OVERRIDES: Record<string, string\[\]> = \{\n/m, `  ${id}: [${spec.catalog.related.map(q).join(", ")}],\n`, new RegExp(`^  ${id}: \\["`, "m"), "related tests");
if (spec.shareCard)
  insertAfter(
    "lib/shareCardCopy.ts",
    /^export const EXAM_SHARE_COPY: [^\n]* = \{\n/m,
    `  ${id}: { ${spec.shareCard.title ? `title: ${q(spec.shareCard.title)}, ` : ""}description: ${q(spec.shareCard.description)} },\n`,
    new RegExp(`^  ${id}: \\{`, "m"),
    "share card copy",
  );

// region
insertAfter("lib/region.ts", /^const TEST_REGIONS: Record<string, TestRegion> = \{\n/m, `  ${id}: ${q(spec.region)},\n`, new RegExp(`[\\s{,]${id}: "`), "region");
if (spec.nonDriving)
  insertAfter("lib/region.ts", /^export const NON_DRIVING_TESTS = new Set\(\[\n/m, `  "${id}",\n`, new RegExp(`"${id}"`), "non-driving");

// mascot, facts, teacher-led
if (spec.mascot)
  insertAfter("lib/tigerAssets.ts", /^const BORROWED_SETS: Record<string, [^\n]*> = \{\n/m, `  ${id}: ${q(spec.mascot)},\n`, new RegExp(`^  ${id}: `, "m"), "mascot");
insertAfter("lib/examFacts.ts", /^export const EXAM_FACTS: Record<string, ExamFacts> = \{\n/m, factsEntry(), new RegExp(`^  ${id}: \\{`, "m"), "facts");
if (spec.teacherLed) {
  insertAfter("components/TeachNudge.tsx", /^const TEACHER_LED = new Set\(\[\n/m, `  "${id}",\n`, new RegExp(`"${id}"`), "teacher-led");
  insertAfter("components/exam/ExamClassFaq.tsx", /^export const TEACHES: Record<string, string> = \{\n/m, `  ${id}: ${q(spec.teacherLed)},\n`, new RegExp(`^  ${id}: `, "m"), "TEACHES");
}

// SEO dates
for (const [name, label] of [
  ["EXAM_LANDINGS_UPDATED_AT", NATIVE ? `${spec.english!.name} (${id}, in ${langName})` : `${spec.shortName} (${id})`],
  ["HUB_PAGES_UPDATED_AT", `${NATIVE ? spec.english!.shortName : spec.shortName} (${id}) in ${spec.catalog.group}`],
] as const) {
  replaceOnce(
    "lib/seoDates.ts",
    new RegExp(`^export const ${name} = "[^"]*"; // `, "m"),
    () => `export const ${name} = "${today}"; // ${label}; before that `,
    new RegExp(`^export const ${name} = .*\\(${id}[,)]`, "m"),
    name,
  );
}

// pages and notes
newFile(`app${spec.landingPath}/page.tsx`, landingSrc);
if (NATIVE) {
  // The landing content, and its registration for the country homepage that quotes it.
  newFile(`lib/landings/${id}.${NATIVE}.json`, JSON.stringify(yearTokens(spec.landing as NativeLanding), null, 2) + "\n");
  const p = "lib/landingContent.ts";
  const name = `${id}${NATIVE.charAt(0).toUpperCase()}${NATIVE.slice(1)}`;
  const s = read(p);
  if (s.includes(`"${id}.${NATIVE}":`)) log.push(`skip  ${p}: landing already registered`);
  else {
    const lastImport = s.lastIndexOf('from "@/lib/landings/');
    const table = /^const LANDINGS: Record<string, TranslatedLandingContent> = \{\n/m.exec(s);
    const end = table ? s.indexOf("\n};", table.index) : -1;
    if (lastImport < 0 || end < 0) fail(`${p}: imports or LANDINGS table not found`);
    else {
      const at = s.indexOf("\n", lastImport) + 1;
      const withEntry = s.slice(0, end + 1) + `  "${id}.${NATIVE}": ${name} as TranslatedLandingContent,\n` + s.slice(end + 1);
      write(p, withEntry.slice(0, at) + `import ${name} from "@/lib/landings/${id}.${NATIVE}.json";\n` + withEntry.slice(at));
      log.push(`edit  ${p}: landing content`);
    }
  }
}
newFile(`docs/exams/${id}.md`, docsNote(idBase));

if (errors.length) {
  console.error("Failed:\n" + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}

console.log(log.join("\n"));
if (DRY) {
  console.log(`\nDry run: ${changed.size} files would change. idBase ${idBase}.`);
  process.exit(0);
}
for (const p of changed) {
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, cache.get(p)!);
}
console.log(`\nWrote ${changed.size} files. idBase ${idBase}.`);

if (!NO_GEN) {
  for (const cmd of [
    "npx tsx scripts/build-training-parts.ts",
    "python3 -I tools/build_exam_sources.py",
    "node scripts/build-email-brand.cjs",
  ]) {
    console.log(`$ ${cmd}`);
    execSync(cmd, { stdio: "inherit" });
  }
}
console.log(`
Left for you:
  - landing screenshots: node scripts/shoot_landing.js (see the exam-bank skill)${NATIVE ? `, saved as public/landing/${id}-{mobile,desktop}-${NATIVE}.png` : ""}
  - after committing: npx tsx scripts/build-landing-dates.ts, commit lib/landingDates.json and lib/examLaunchDates.json
  - npx tsc --noEmit && npm run lint && npm test`);
