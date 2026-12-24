import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { ExamLandingHero, ExamLandingCTA } from "@/components/exam/ExamLandingHero";
import { pickLandingTryQuestion } from "@/lib/landingTryQuestion";
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { ExamConfig, examTestLength, getExamById, stateBankTotal } from "@/lib/exams";
import { examLandingAlternates, examOffers } from "@/lib/examSeo";
import { ExamLanguageLinks } from "@/components/exam/ExamRelatedTests";
import { ORGANIZATION_ID } from "@/lib/siteSchema";
import { stateLandingUpdatedAt } from "@/lib/landingDates";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { SITE_URL } from "@/lib/siteUrl";
import {
  FAMILY_TERMS,
  STATE_FAMILIES,
  STATE_ONLY_FAMILIES,
  StateFamily,
  stateExamFacts,
  stateLandingPath,
  stateVariants,
} from "@/lib/stateLandings";

/**
 * The indexable landing of one state version of an exam family, e.g.
 * /real-estate-practice-test/california. Everything on it comes from the
 * state's ExamConfig, its bank and its official facts (lib/stateLandings.ts),
 * so a new state gets a page by being added to EXAM_VARIANTS. Server
 * component: the route imports the family's state banks first.
 */

const YEAR = 2026;

function pageCopy(variant: ExamConfig) {
  const family = variant.variantOf as StateFamily;
  const terms = FAMILY_TERMS[family];
  const state = variant.jurisdiction!.name;
  const title = `${state} ${terms.title} ${YEAR}`;
  const lengths = Array.from({ length: variant.statePracticeCount ?? 0 }, (_, i) => String(examTestLength(variant, i + 2)));
  const sizes = new Intl.ListFormat("en-US", { style: "long", type: "conjunction" }).format(lengths);
  const stateOnly = STATE_ONLY_FAMILIES.has(family);
  const bankSize = stateBankTotal(variant);
  // Notary outside CA and NY mixes general questions with questions on the state's own law.
  const mixed = stateOnly && variant.stateQuestionCount !== undefined;
  const lawPhrase = mixed ? `on general notary practice and ${state} notary law` : `written from ${state} notary law`;
  const provider = variant.theoryProvider;
  const papers = variant.statePapers;
  const paperSummary = papers?.map((paper, i) => {
    const length = examTestLength(variant, variant.testCount + lengths.length + i + 1);
    const timing = paper.minutes === null ? " with no practice timer" : ` in ${paper.minutes} minutes`;
    return `${paper.label} has ${length} questions${timing}.`;
  }).join(" ");
  // Blueprint keys are per state (txLaw, paLaw, flBarLaw, psiSafety...). Read them by suffix
  // so every state row gets a real answer, not just the ones named here.
  const blueprintCount = (pattern: RegExp) =>
    Object.entries(variant.blueprint).find(([key]) => pattern.test(key))?.[1];
  const lawCount = blueprintCount(/Law$/);
  const safetyCount = blueprintCount(/(Infection|Safety)$/);
  const stateFocus = lawCount && safetyCount
    ? `The ${state} test includes ${lawCount} questions on ${state} laws and rules and ${safetyCount} on safety and infection control.`
    : safetyCount
      ? `The ${state} test has ${safetyCount} questions on safety and infection control.`
      : lawCount
        ? `The ${state} test includes ${lawCount} questions on ${state} laws and rules.`
        : `Use the ${state} version to practice its own rules and written exam topics.`;
  const coverage = provider
    ? `based on the ${provider} written exam outline for ${state}`
    : `covering general topics and ${state} rules`;
  const description = stateOnly
    ? `${bankSize} ${state} ${terms.exam} practice questions with explanations, ${mixed ? `on general notary practice and ${state}'s own notary law` : `written from ${state}'s own notary law`}. Free to start, no account needed.`
    : `${bankSize} ${state} ${terms.exam} practice questions with explanations, ${coverage}. Free to start, no account needed.`;
  const familyName = getExamById(family)!.name;
  const faqs = stateOnly
    ? [
        {
          q: `How many questions are in the ${state} ${terms.exam} practice?`,
          a: `${bankSize} original questions in ${variant.trainingSets.length} topic sets and ${variant.testCount} practice tests of ${variant.questionsPerTest} questions.`,
        },
        {
          q: `What score do I need on the ${state} practice test?`,
          a: variant.passIsTarget
            ? `Tigertest uses ${variant.passPct} percent as a practice target. Check with the exam provider for current scoring rules. A practice score does not predict your result on the real exam, so use it to find the topics to drill.`
            : `The passing score for each practice test is ${variant.passPct} percent. A practice score does not predict your result on the real exam, so use it to find the topics to drill.`,
        },
        {
          q: `Does this cover ${state} notary law?`,
          a: mixed
            ? `Yes. ${variant.copy.sourceLine}`
            : `Yes. Every question was written from ${state}'s own notary law and official study material. ${variant.copy.sourceLine}`,
        },
        {
          q: `Is the ${state} ${terms.exam} practice free?`,
          a: `It is free to start with no account. Test 1 and the first topic sets are free. Tigertest Premium opens the remaining locked tests and training steps with one payment.`,
        },
        {
          q: `I am applying in another state. What should I use?`,
          a: `Tigertest has ${stateVariants(family).length} state versions of the notary exam. For any other state, use the general ${familyName}, which covers general notary duties, then read your state's official handbook for its own figures.`,
        },
      ]
    : [
    {
      q: `How many questions are in the ${state} practice exam?`,
      a: papers
        ? `${paperSummary} Each paper has its own score. ${variant.stateBank ? `Combined practice uses the same ${variant.questionsPerTest} questions. The shorter tests split our full bank of ${bankSize} questions into groups of ${sizes}.` : `The shorter tests and combined practice use the same ${variant.questionsPerTest} questions.`}`
        : `The main practice test has ${variant.questionsPerTest} questions. The ${lengths.length} shorter practice tests split ${variant.stateBank ? `our full bank of ${bankSize} questions` : "those questions"} into groups of ${sizes}. ${provider ? `The practice questions follow the subject areas on the ${provider} outline.` : `The bank covers general topics and ${state} rules.`}`,
    },
    {
      q: `What score do I need on the ${state} practice exam?`,
      a: variant.passPct === null
        ? "The practice exam shows how many questions you got right, with no pass mark. Use your results by topic to choose what to study next."
        : variant.passIsTarget
          ? `Tigertest uses ${variant.passPct} percent as a practice target. Check with the exam provider for current scoring rules. A practice score does not predict your result on the real exam, so use it to find the content areas to drill.`
          : `The passing score for this practice test is ${variant.passPct} percent. A practice score does not predict your result on the real exam, so use it to find the content areas to drill.`,
    },
    provider
      ? {
          q: `How does the ${state} test differ from the national practice?`,
          a: `The national practice follows the NIC theory outline. ${stateFocus} ${variant.copy.sourceLine}`,
        }
      : {
          q: `Does this cover ${state} law?`,
          a: `Yes. National questions were checked against ${state} law, and the ${state}-only questions cover the state's own statutes and rules. ${variant.copy.sourceLine}`,
        },
    {
      q: `Is the ${state} ${terms.exam} practice free?`,
      a: `It is free to start with no account. The first short practice test and the ${papers ? "combined practice" : "main practice test"} are free. Tigertest Premium opens the remaining locked tests and training steps with one payment.`,
    },
    {
      q: `I am testing in another state. What should I use?`,
      a: provider
        ? `Check your board's candidate bulletin. If your state uses NIC, choose the national ${familyName}. Other providers may test different topics.`
        : `Tigertest has ${stateVariants(family).length} state versions of this exam. For any other state, use the national practice, which covers general topics. Check your board's outline for local requirements.`,
    },
  ];
  // Questions about the real exam come first, answered from the state's own
  // official facts (lib/stateExamFacts.json), so each state's FAQ says something
  // only that state's page can. The product questions above follow them.
  const official = officialFaqs(variant, state, terms.exam);
  return { family, terms, state, title, description, faqs: [...official, ...faqs], coverage, stateOnly, bankSize, mixed, lawPhrase };
}

/** First fact row whose label is one of `labels` (labels differ a little between states' sources files). */
function factValue(rows: { label: string; value: string }[], labels: string[]): string | undefined {
  for (const label of labels) {
    const row = rows.find((r) => r.label.toLowerCase() === label.toLowerCase());
    if (row) return row.value;
  }
  return undefined;
}

const sentence = (value: string) => (/[.!?]"?$/.test(value) ? value : `${value}.`);

/** FAQ entries on the real exam, one per official fact the state's sources file records. */
function officialFaqs(variant: ExamConfig, state: string, exam: string): { q: string; a: string }[] {
  const facts = stateExamFacts(variant.id);
  if (!facts) return [];
  const checked = facts.accessed ? ` Checked against the official source on ${facts.accessed}.` : "";
  const answer = (value: string | undefined) => (value ? `${sentence(value)}${checked}` : undefined);
  const vendor = variant.theoryProvider ?? factValue(facts.rows, ["Vendor", "Exam vendor", "Administered by", "Who gives the exam", "Exam provider", "Exam owner", "Vendor and handbook"]);
  const regulator = factValue(facts.rows, ["Regulator", "Licensing board"]);
  // A row labelled "Exam" often contains only a code or time. Prefer actual
  // counts and show both papers in states licensing the two lines separately.
  const lineCounts = facts.rows.filter(({ label }) =>
    /^(Life|Health|A&H|Disability \(A&H\)|Accident & Health|Property|Casualty)( Producer)? exam( \(.*\))?$/i.test(label)
  );
  const count =
    (lineCounts.length >= 2 ? lineCounts.map(r => sentence(`${r.label}: ${r.value}`)).join(" ") : undefined) ??
    factValue(facts.rows, ["Questions", "Scored items", "Items and time", "Items and time (combined)", "Exam and items", "Length and time", "Iowa items", "Scored questions", "Number of questions", "National item count, time, pass mark", "Format (salesperson)"]) ??
    facts.rows.find(r => /^Scored items \(Series /i.test(r.label))?.value;
  // Where the sources file records the two portions instead of one total.
  const national = factValue(facts.rows, ["National portion", "National section", "General (national) portion"]);
  const local = factValue(facts.rows, ["State portion", "State section", `${state} portion`, `${state} state portion`]);
  const portions = national && local ? `National portion: ${sentence(national)} State portion: ${sentence(local)}` : undefined;
  const format = factValue(facts.rows, ["Format", "Exam structure", "Split", "Length", "Sections", "Salesperson exam", "Exam", "Exams offered", "Exams", "Exams and times"]);
  const questionCount = count ?? portions ?? (format && /\b\d+ (?:scored|questions|items|general)\b/i.test(format) ? format : undefined);
  const entries: [string, string | undefined][] = [
    [
      `Who gives the ${state} ${exam}?`,
      vendor || regulator
        ? `${[vendor && `Test vendor: ${sentence(vendor)}`, regulator && `Regulator: ${sentence(regulator)}`].filter(Boolean).join(" ")}${checked}`
        : undefined,
    ],
    [`How many questions are on the real ${state} ${exam}?`, answer(questionCount)],
    [`What is the pass mark on the real ${state} ${exam}?`, answer(factValue(facts.rows, ["Pass mark", "Pass score", "Passing score", "Pass", "National item count, time, pass mark", "Scoring", "Results"]))],
    [`Can I retake the ${state} ${exam} if I fail?`, answer(factValue(facts.rows, ["Retakes", "Retake", "Retaking", "Pass and retakes", "Score validity / attempts", "Parts scored separately"]))],
  ];
  return entries.flatMap(([q, a]) => (a ? [{ q, a }] : []));
}

export function stateLandingMetadata(variant: ExamConfig): Metadata {
  const { title, description } = pageCopy(variant);
  const path = stateLandingPath(variant);
  // shareImageUrl() takes the bare exam id; passing "/og/<id>" built /og/%2Fog%2F<id>, which 404s.
  const image = shareImageUrl(variant.variantOf!);
  return {
    title: `${title} - Free`,
    description,
    alternates: {
      canonical: `${SITE_URL}${path}`,
      ...(variant.translations ? { languages: examLandingAlternates(variant.id) } : {}),
    },
    robots: { index: true, follow: true },
    openGraph: { title: `Free ${title}`, description, url: `${SITE_URL}${path}`, type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: `Free ${title}`, description, images: [image] },
  };
}

export function StateExamLanding({ variant, shots }: { variant: ExamConfig; shots: { mobile: string; desktop: string } }) {
  const { family, terms, state, title, description, faqs, coverage, stateOnly, bankSize, mixed, lawPhrase } = pageCopy(variant);
  const familyExam = getExamById(family)!;
  const path = stateLandingPath(variant);
  const url = `${SITE_URL}${path}`;
  const dashboardHref = `${variant.slug}/dashboard`;
  const tryId = pickLandingTryQuestion(dashboardHref, undefined, { examId: variant.id, mention: state })?.questionId;
  const facts = stateExamFacts(variant.id);
  const updated = stateLandingUpdatedAt(variant.id);
  const source = facts?.rows.find((r) => r.url)?.url;
  const blueprint = Object.entries(variant.blueprint)
    .map(([key, n]) => ({ label: variant.categoryLabels[key] ?? key, n }))
    .sort((a, b) => b.n - a.n);
  const otherStates = stateVariants(family).filter((e) => e.id !== variant.id);
  const sameState = STATE_FAMILIES.filter((f) => f !== family)
    .flatMap((f) => stateVariants(f))
    .filter((e) => e.jurisdiction!.code === variant.jurisdiction!.code);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: `Tigertest - ${title}`,
        description,
        url,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        offers: examOffers(variant.id),
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        dateModified: updated,
        inLanguage: "en-US",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": ORGANIZATION_ID },
        ...(source ? { citation: source } : {}),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div data-theme={family} className="flex-1 bg-white dark:bg-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free {title}
          </h1>
          <ExamLandingHero
            dashboardHref={dashboardHref}
            shortName={variant.shortName}
            subtitle={
              stateOnly
                ? `${bankSize} questions ${lawPhrase}. Free to start, no account needed.`
                : `${bankSize} questions ${coverage}. Free to start, no account needed.`
            }
            shots={shots}
            // A question on this state's own law, from the state version's free sets.
            tryFrom={{ examId: variant.id, mention: state }}
          />
        </div>
      </div>

      {/* At a glance */}
      <section aria-labelledby="state-facts" className="max-w-4xl mx-auto px-6 pt-8 md:pt-12">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 md:p-8">
          <h2 id="state-facts" className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
            The {state} {terms.exam} at a glance
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-200 mb-6">
            {stateOnly
              ? `Study ${mixed ? `general notary practice and ${state} notary law` : `${state} notary law`} in ${variant.trainingSets.length} topic sets, then test yourself with the same questions.`
              : variant.statePapers
                ? `Study by topic, then take each paper separately. The combined practice lets you review ${variant.stateBank ? "the questions of every paper" : "all the questions"} without a timer.`
                : variant.theoryProvider
                  ? `Study the ${variant.theoryProvider} written exam topics in ${variant.trainingSets.length} sets, then practice with three short tests and one main practice test.`
                : `Study national topics and ${state} law in ${variant.trainingSets.length} topic sets, then test yourself with the same questions.`}
          </p>
          {facts && (
            <dl className="border-t border-gray-200 dark:border-gray-800">
              {facts.rows.map((row) => (
                <div key={row.label} className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6 py-3 border-b border-gray-200 dark:border-gray-800">
                  <dt className="sm:w-1/3 shrink-0 text-gray-500 dark:text-gray-400">{row.label}</dt>
                  <dd className="min-w-0 sm:text-right font-medium [overflow-wrap:anywhere] text-gray-900 dark:text-gray-50">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="mt-5 text-sm text-gray-500 dark:text-gray-400">
            {facts?.accessed ? `Facts checked against official sources on ${facts.accessed}. ` : ""}
            {variant.copy.sourceLine}
            {source && (
              <>
                {" "}
                <a href={source} target="_blank" rel="noopener noreferrer" className="text-brand-dark underline underline-offset-2 hover:decoration-2">
                  Official source
                  <ExternalLink className="ml-0.5 inline h-3 w-3 align-baseline" aria-hidden="true" />
                </a>
              </>
            )}
          </p>
        </div>
      </section>

      {/* What you practice */}
      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-4">
          How the {state} practice works
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 text-center max-w-2xl mx-auto mb-10">{variant.copy.trainingSub}</p>
        <div className="grid md:grid-cols-2 gap-6">
          {variant.trainingSets.map((set) => (
            <div key={set.id} className="bg-gray-50 dark:bg-gray-950 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-1">
                Set {set.setNumber}: {set.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {set.size} questions · {set.weightLabel}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6 bg-gray-50 dark:bg-gray-950 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">
            {stateOnly ? `Each of the ${variant.testCount} practice tests` : variant.statePapers ? "Combined practice" : "Main practice test"}: {variant.questionsPerTest} questions, {variant.passPct === null ? "raw scores only" : variant.passIsTarget ? `${variant.passPct}% practice target` : `${variant.passPct}% to pass`}
          </h3>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-1 text-gray-600 dark:text-gray-300">
            {blueprint.map((b) => (
              <li key={b.label} className="flex justify-between gap-4">
                <span>{b.label}</span>
                <span className="tabular-nums font-medium text-gray-900 dark:text-gray-50">{b.n}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ExamSampleQuestions
        examId={variant.id}
        page={{ shortName: `${state} ${terms.exam}`, name: title, questions: bankSize, path, tryId }}
      />

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          {state} {terms.exam} practice: common questions
        </h2>
        <div className="space-y-8">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{f.q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.a}</p>
            </div>
          ))}
        </div>
      </div>

      <ExamLanguageLinks examId={variant.id} lang="en" />

      {/* Other states and the national practice */}
      <div className="bg-gray-50 dark:bg-gray-950 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            {stateOnly ? "Other states and the general practice" : "Other states and the national practice"}
          </h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-brand-dark">
            <li>
              <Link href={familyExam.landingPath!} className="underline underline-offset-2 font-semibold">
                {familyExam.name} ({stateOnly ? "general" : "national"})
              </Link>
            </li>
            {sameState.map((e) => (
              <li key={e.id}>
                <Link href={stateLandingPath(e)} className="underline underline-offset-2">
                  {state} {FAMILY_TERMS[e.variantOf as StateFamily].exam}
                </Link>
              </li>
            ))}
            {otherStates.map((e) => (
              <li key={e.id}>
                <Link href={stateLandingPath(e)} className="underline underline-offset-2">
                  {e.jurisdiction!.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-6">
            Practice only. Not affiliated with{" "}
            {stateOnly ? "any state agency or exam provider" : "any state regulator, PSI, Pearson VUE or Prometric"}, and a
            practice score does not predict your exam result.
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            Ready for the {state} {terms.exam}?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
            Start for free. No account required. {bankSize} questions{" "}
            {stateOnly ? lawPhrase : coverage}.
          </p>
          <ExamLandingCTA dashboardHref={dashboardHref} />
        </div>
      </div>
    </div>
  );
}
