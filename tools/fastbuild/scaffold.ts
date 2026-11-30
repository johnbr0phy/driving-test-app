/**
 * Fast build scaffolder: wires a finished v1 bank into the app from one spec file.
 *
 *   npx tsx tools/fastbuild/scaffold.ts tools/next100/<id>/spec.json            # write everything
 *   npx tsx tools/fastbuild/scaffold.ts tools/next100/<id>/spec.json --dry-run  # list what would change
 *   npx tsx tools/fastbuild/scaffold.ts <spec> --no-generators                  # skip the generated JSON
 *
 * It does by script what references/wiring.md in the exam-bank skill does by hand: ExamConfig,
 * unions, bank module, category labels in five dictionaries, light and dark theme, catalog
 * blurb, org, hub group, search aliases, region, mascot, facts, teacher-led lists, five app
 * wrappers, the landing (from the standard template), the docs/exams notes file, the search
 * test cases and the SEO dates. Then it runs the generators (training parts and bank sizes,
 * exam sources, email palette).
 *
 * Idempotent: every insert is skipped when the exam is already there, so it is safe to rerun
 * after editing the spec (rerunning does not rewrite inserts already made: undo them first, or
 * edit by hand). The whole spec is validated before any file is touched.
 *
 * v1 exams only. v2 exams still follow docs/claude/v2-engine.md by hand.
 * Spec format: tools/fastbuild/SPEC.md. Example: tools/fastbuild/example.spec.json.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { execSync } from "node:child_process";

// ---------- spec ----------
interface Category { key: string; label: string; perTest: number }
interface TrainingSet { name: string; categories: string[] }
interface Faq { q: string; a: string }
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
  passPct: number;
  blueprintComment: string;
  categories: Category[];
  trainingSets: TrainingSet[];
  copy: {
    guestPrompt: string;
    trainingHeading?: string;
    trainingSub: string;
    testsHeading: string;
    heroSubs: [string, string, string, string, string];
    sourceLine: string;
  };
  region: string;
  nonDriving: boolean;
  theme: { hue: number; saturation?: number; lightness?: number; comment: string };
  mascot?: string;
  catalog: { blurb: string; org: string; group: string; aliases: string; searchCases: [string, string][] };
  teacherLed?: string;
  facts: { answer: string; rows: { label: string; value: string }[]; basedOn: string; source?: { name: string; url: string } };
  landing: {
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
  };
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
const today = new Date().toISOString().slice(0, 10);
const year = today.slice(0, 4);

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
const jsx = (s: string) => {
  if (/[{}<>]/.test(s)) fail(`JSX text may not contain { } < >: ${s.slice(0, 60)}`);
  return s.replace(/&/g, "&amp;").replace(/'/g, "&apos;");
};
const pascal = id.charAt(0).toUpperCase() + id.slice(1);

// ---------- validation ----------
function validate() {
  if (!/^[a-z][a-z0-9]{2,15}$/.test(id)) fail(`id "${id}" must be lowercase letters and digits`);
  if (!/^[A-Z0-9]{2,14}$/.test(spec.stateCode)) fail(`stateCode "${spec.stateCode}" must be upper case`);
  if (!spec.slug.startsWith("/") || !spec.landingPath.startsWith("/")) fail("slug and landingPath start with /");
  if (!spec.landingPath.endsWith("-practice-test")) fail("landingPath ends with -practice-test");
  if (!spec.questionIdPrefix.endsWith("-")) fail("questionIdPrefix ends with -");
  const keys = spec.categories.map((c) => c.key);
  if (new Set(keys).size !== keys.length) fail("duplicate category keys");
  const perTest = spec.categories.reduce((n, c) => n + c.perTest, 0);
  if (perTest !== 50) fail(`category perTest counts sum to ${perTest}, not 50`);
  const inSets = spec.trainingSets.flatMap((t) => t.categories);
  for (const k of keys) if (inSets.filter((x) => x === k).length !== 1) fail(`category ${k} must be in exactly one training set`);
  for (const k of inSets) if (!keys.includes(k)) fail(`training set names unknown category ${k}`);
  // Every dashboard needs at least eight completable steps (CLAUDE.md): sets plus the 4 tests.
  if (spec.trainingSets.length + 4 < 8)
    fail(`dashboard has ${spec.trainingSets.length + 4} steps (${spec.trainingSets.length} sets + 4 tests); it needs at least 8`);
  for (const t of spec.trainingSets) {
    const size = t.categories.reduce((n, k) => n + 4 * (spec.categories.find((c) => c.key === k)?.perTest ?? 0), 0);
    if (size < 20 || size > 60) log.push(`warn  training set "${t.name}" has ${size} questions (aim for 35 to 60)`);
  }
  if (spec.copy.heroSubs.length !== 5) fail("copy.heroSubs needs 5 lines");
  const L = spec.landing;
  if (!L.subtitle.endsWith("Free to start, no account needed.")) fail('landing.subtitle must end "Free to start, no account needed."');
  if (!/^Free .* Practice Test/.test(L.title) || !L.title.includes(year)) fail(`landing.title starts "Free ... Practice Test" and has ${year}`);
  if (L.faqs.length < 5) fail("landing.faqs needs at least 5");
  if (L.studyTips.length !== 4) fail("landing.studyTips needs 4");
  const all = JSON.stringify(spec);
  if (all.includes("\u2014")) fail("em dash in spec");
  if (/TigerTest|tigertest(?!\.io)/.test(all.replace(/tigertest\.io/g, ""))) fail('write the brand as "Tigertest"');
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
      if (n !== c.perTest * 4) fail(`bank has ${n} ${c.key} questions, spec needs ${c.perTest * 4}`);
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
  const h = spec.theme.hue;
  const s = spec.theme.saturation ?? 70;
  const l = spec.theme.lightness ?? 30;
  const brand: HSL = [h, s, l];
  if (whiteContrast(brand) < 4.6) fail(`theme: white text on ${fmt(brand)} is ${whiteContrast(brand).toFixed(2)}:1, needs 4.5; lower lightness`);
  // Hue clash rule (CLAUDE.md): within 8 degrees of another theme, differ by 15+ saturation or 8+ lightness.
  const css = read("app/globals.css").split("/* Dark mode.")[0];
  for (const m of css.matchAll(/\[data-theme="([^"]+)"\]\s*\{[^}]*?--brand:\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%/g)) {
    if (m[1] === id) continue;
    const [oh, os, ol] = [+m[2], +m[3], +m[4]];
    const dh = Math.min(Math.abs(oh - h), 360 - Math.abs(oh - h));
    if (dh <= 8 && Math.abs(os - s) < 15 && Math.abs(ol - l) < 8)
      fail(`theme: hue ${h} ${s}% ${l}% clashes with ${m[1]} (${oh} ${os}% ${ol}%); change saturation by 15+ or lightness by 8+`);
  }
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
  const pool = (k: string) => 4 * spec.categories.find((c) => c.key === k)!.perTest;
  const sets = spec.trainingSets.map((t, i) => {
    const size = t.categories.reduce((n, k) => n + pool(k), 0);
    const per = size / 4;
    return `    { setNumber: ${i + 1}, id: ${idBase + i + 1}, name: ${q(t.name)}, categories: [${t.categories.map(q).join(", ")}], size: ${size}, weightLabel: "${per} of 50 test questions" },`;
  });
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
  testCount: 4,
  questionsPerTest: 50,
  passPct: ${spec.passPct},
${comment}
  blueprint: {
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
// IDs: tests ${idBase + 1}-${idBase + 4}, sets ${idBase + 1}-${idBase + spec.trainingSets.length} (fast build ${today}).
// Dashboard: ${spec.trainingSets.length} sets + 4 tests = ${spec.trainingSets.length + 4} steps.

`;
}

function landing(): string {
  const L = spec.landing;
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
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { examOffers } from "@/lib/examSeo";

// Generated by tools/fastbuild/scaffold.ts from ${specPath}. Edit the spec and regenerate, or edit here.
const siteUrl = SITE_URL;
const path = ${q(spec.landingPath)};

const title = ${q(L.title)};
const metaDescription =
  ${q(L.metaDescription)};
const description =
  ${q(L.description)};

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    ${q(L.keywords)},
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
            ${jsx(h1)}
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

function wrappers() {
  const dir = `app${spec.slug}`;
  newFile(`${dir}/layout.tsx`, `import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("${id}");

export default function ${pascal}Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="${id}" className="flex-1 flex flex-col">{children}</div>;
}
`);
  newFile(`${dir}/page.tsx`, `import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("${spec.slug}/dashboard");
}
`);
  newFile(`${dir}/dashboard/page.tsx`, `"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function ${pascal}DashboardPage() {
  return <ExamDashboard exam={getExamById("${id}")!} />;
}
`);
  for (const [sub, comp] of [["drill", "ExamDrillPage"], ["stats", "ExamStatsPage"]] as const) {
    const Name = sub === "drill" ? "Drill" : "Stats";
    newFile(`${dir}/${sub}/page.tsx`, `"use client";

import "@/lib/banks/${id}";
import { ${comp} } from "@/components/exam/${comp}";
import { getExamById } from "@/lib/exams";

export default function ${pascal}${Name}Page() {
  return <${comp} exam={getExamById("${id}")!} />;
}
`);
  }
}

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
  const pools = spec.categories.map((c) => `${c.label.toLowerCase()} ${c.perTest * 4}`).join(", ");
  const per = spec.categories.map((c) => `${c.key} ${c.perTest}`).join(", ");
  return `- **${spec.name.replace(/ Practice Test$/, "")}** (\`${id}\`, ${spec.region}, \`${spec.slug}/*\`, landing \`${spec.landingPath}\`): \`${spec.bankFile}\` (200 original questions: ${pools}). Tests ${idBase + 1}-${idBase + 4}, sets ${idBase + 1}-${idBase + spec.trainingSets.length} (${spec.trainingSets.map((t) => t.name).join("; ")}). State code \`${spec.stateCode}\`, prefix \`${spec.questionIdPrefix}\`, pass ${spec.passPct}%. Per test: ${per}. Blueprint: ${spec.blueprintComment} Sources: \`${spec.sourcesDir}/sources.md\`. Build: \`${spec.buildCommand ?? `python3 -I tools/fastbuild/build_bank.py ${spec.sourcesDir}`}\`. Hub group "${spec.catalog.group}". Theme \`[data-theme="${id}"]\` hue ${spec.theme.hue}${spec.mascot ? `, mascot borrowed from \`${spec.mascot}\`` : ""}. Wired with tools/fastbuild/scaffold.ts on ${today}.\n`;
}

// ---------- run ----------
validate();
let idBase: number;
if (spec.idBase === "auto") {
  const max = Math.max(...[...read("lib/exams.ts").matchAll(/"?idBase"?: (\d+),/g)].map((m) => +m[1]));
  const existing = new RegExp(`const ${id}: ExamConfig = \\{[\\s\\S]*?idBase: (\\d+),`).exec(read("lib/exams.ts"));
  idBase = existing ? +existing[1] : Math.floor(max / 100) * 100 + 100;
} else idBase = spec.idBase;
const theme = themeBlock();
const landingSrc = landing();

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
  `  // ${spec.shortName} (${id})\n` + spec.categories.map((c) => `  | "${c.key}"\n`).join(""),
  new RegExp(`\\| "${spec.categories[0].key}"`),
  "QuestionCategory",
);
for (const lang of ["en", "es", "ko", "vi", "zh"]) {
  insertAfter(
    `i18n/${lang}.ts`,
    /^  categories: \{\n/m,
    spec.categories.map((c) => `    ${c.key}: ${q(c.label)},\n`).join(""),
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

// region
insertAfter("lib/region.ts", /^const TEST_REGIONS: Record<string, TestRegion> = \{\n/m, `  ${id}: ${q(spec.region)},\n`, new RegExp(`[\\s{,]${id}: "`), "region");
if (spec.nonDriving)
  insertAfter("lib/region.ts", /^export const NON_DRIVING_TESTS = new Set\(\[\n/m, `  "${id}",\n`, new RegExp(`"${id}"`), "non-driving");

// mascot, facts, teacher-led
if (spec.mascot)
  insertAfter("lib/tigerAssets.ts", /^const BORROWED_SETS: Record<string, string> = \{\n/m, `  ${id}: ${q(spec.mascot)},\n`, new RegExp(`^  ${id}: `, "m"), "mascot");
insertAfter("lib/examFacts.ts", /^export const EXAM_FACTS: Record<string, ExamFacts> = \{\n/m, factsEntry(), new RegExp(`^  ${id}: \\{`, "m"), "facts");
if (spec.teacherLed) {
  insertAfter("components/TeachNudge.tsx", /^const TEACHER_LED = new Set\(\[\n/m, `  "${id}",\n`, new RegExp(`"${id}"`), "teacher-led");
  insertAfter("components/exam/ExamClassFaq.tsx", /^export const TEACHES: Record<string, string> = \{\n/m, `  ${id}: ${q(spec.teacherLed)},\n`, new RegExp(`^  ${id}: `, "m"), "TEACHES");
}

// SEO dates
for (const [name, label] of [
  ["EXAM_LANDINGS_UPDATED_AT", `${spec.shortName} (${id})`],
  ["HUB_PAGES_UPDATED_AT", `${spec.shortName} (${id}) in ${spec.catalog.group}`],
] as const) {
  replaceOnce(
    "lib/seoDates.ts",
    new RegExp(`^export const ${name} = "[^"]*"; // `, "m"),
    () => `export const ${name} = "${today}"; // ${label}; before that `,
    new RegExp(`^export const ${name} = .*\\(${id}\\)`, "m"),
    name,
  );
}

// pages and notes
wrappers();
newFile(`app${spec.landingPath}/page.tsx`, landingSrc);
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
  - landing screenshots: node scripts/shoot_landing.js (see the exam-bank skill)
  - after committing: npx tsx scripts/build-landing-dates.ts, commit lib/landingDates.json and lib/examLaunchDates.json
  - npx tsc --noEmit && npm run lint && npm test`);
