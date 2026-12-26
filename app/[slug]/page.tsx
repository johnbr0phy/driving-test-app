import { DmvRuleChange } from "@/components/dmv/DmvRuleChange";
import { PracticeReview } from "@/components/exam/PracticeReview";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle2,
  FileText,
  Target,
  Clock,
  BookOpen,
  AlertCircle,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { states, getStateBySlug, permitAgeText } from "@/data/states";
import DMV_STATE_SOURCES from "@/data/dmvStateSources.json";
import { STATE_PAGES_UPDATED_AT } from "@/lib/seoDates";
import { stateLandingData, getStateLandingInfo } from "@/data/stateLandingData";
import { isViState } from "@/data/viStates";
import { isZhState } from "@/data/zhStates";
import { isKoState } from "@/data/koStates";
import { SITE_URL } from "@/lib/siteUrl";
import { examOffers } from "@/lib/examSeo";
import { DmvSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { stateMostMissed } from "@/lib/server/stateMostMissed";
import { dmvStateTryQuestion } from "@/lib/dmvLandingTryQuestion";
import { DmvStateTry } from "@/components/DmvStateTry";
import { DMV_FREE_COUNTS } from "@/lib/examFreeCounts";
import dmvQuestions from "@/data/questions.json";
import { getDmvBank } from "@/lib/server/dmvBank";
import type { Question } from "@/types";
import { examRedirectSlugs, examRedirectTarget } from "@/lib/examAppRoute";

const siteUrl = SITE_URL;

// Original publish date for state DMV practice test pages. Bump only on a
// major content refactor: schema requires a real, stable publishedAt.
const STATE_PAGE_PUBLISHED_AT = "2026-03-13";

/** Reader's words for the categories of the state-law questions (data/questions.json). */
const STATE_TOPIC_LABELS: Record<string, string> = {
  gdlLicensing: "permits and graduated licensing",
  cellPhone: "phone and texting laws",
  duiStateLaws: "DUI and alcohol laws",
  speedLimits: "speed limits",
  stateUnique: "rules particular to the state",
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

function parseStateSlug(slug: string): string | null {
  const match = slug.match(/^(.+)-dmv-practice-test$/);
  return match ? match[1] : null;
}

export const dynamicParams = false;
// Re-rendered daily so the most-missed questions (lib/server/stateMostMissed.ts)
// follow the nightly stats, the same as the /questions/<exam>/most-missed pages.
export const revalidate = 86400;

// Also every exam's bare /<exam> (lib/examAppRoute.ts), a 308 to its dashboard,
// as each exam's own app/<exam>/page.tsx did before Dec 2026.
export async function generateStaticParams() {
  return [
    ...states.map((state) => ({
      slug: `${state.slug}-dmv-practice-test`,
    })),
    ...examRedirectSlugs().map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (examRedirectTarget(slug)) return { robots: { index: false, follow: true } };
  const stateSlug = parseStateSlug(slug);
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;

  if (!state) {
    return { title: "State Not Found" };
  }

  // A few high-demand states carry their own search phrasing (data/stateLandingData.ts `seo`).
  // The default leads with "permit practice test": Search Console (Nov 2026) shows that is
  // how people search in every state checked (Utah, Ohio, Nevada, Georgia), with "dmv
  // practice test" second. The description gives the real test's size from data/states.ts.
  const seo = getStateLandingInfo(state.code)?.seo;
  const title = seo?.title ?? `${state.name} Permit Practice Test 2027 - Free DMV Practice Test | Tigertest`;
  const description =
    seo?.description ??
    `Free ${state.name} permit practice test: 200 questions from the ${state.name} driver's manual. The real ${state.name} permit test has ${state.writtenTestQuestions} questions and you need ${state.passCount} right to pass.`;
  const canonicalUrl = `${siteUrl}/${state.slug}-dmv-practice-test`;

  return {
    // The string already carries the brand; skip the root layout's "%s | Tigertest" template.
    title: { absolute: title },
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en": canonicalUrl,
        "es": `${siteUrl}/es/${state.slug}-examen-practica-dmv`,
        ...(isViState(state.code)
          ? { "vi": `${siteUrl}/vi/${state.slug}-thi-thu-dmv` }
          : {}),
        ...(isKoState(state.code)
          ? { "ko": `${siteUrl}/ko/${state.slug}-dmv-pilgi-siheom` }
          : {}),
        ...(isZhState(state.code)
          ? { "zh-Hans": `${siteUrl}/zh/${state.slug}-dmv-bishi-lianxi` }
          : {}),
        "x-default": canonicalUrl,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonicalUrl,
      siteName: "Tigertest",
      images: [
        {
          url: shareImageUrl(`dmv-${state.code.toLowerCase()}`),
          width: 1200,
          height: 630,
          alt: `${state.name} DMV Practice Test - Tigertest`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImageUrl(`dmv-${state.code.toLowerCase()}`)],
    },
  };
}

export default async function StateDMVPracticeTestPage({
  params,
}: PageProps) {
  const { slug } = await params;
  const examDashboard = examRedirectTarget(slug);
  if (examDashboard) permanentRedirect(examDashboard);
  const stateSlug = parseStateSlug(slug);
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;

  if (!state) {
    notFound();
  }

  const landingInfo = getStateLandingInfo(state.code);
  if (!landingInfo) {
    notFound();
  }

  const tryQuestion = dmvStateTryQuestion(state.code);
  // The try card in the hero asks one of these; the sample block below shows others.
  const stateQuestions = getDmvBank(state.code, "en", false).filter((q) => q.state === state.code && q.questionId !== tryQuestion?.questionId);
  const missed = await stateMostMissed(stateQuestions.map((q) => q.questionId), 6);

  const rawPassing = state.passCount;
  // The real test, one fact per row. Every value is the state's own figure.
  const examFacts = [
    { label: "Who gives the test", value: landingInfo.testGivenBy ?? `${state.name} ${state.dmvName}` },
    { label: "Questions", value: `${state.writtenTestQuestions} multiple-choice questions` },
    { label: "To pass", value: landingInfo.passRule ?? `${rawPassing} correct (${state.passingScore}%)` },
    { label: "Minimum permit age", value: permitAgeText(state.minPermitAge, "en") },
    { label: "If you fail", value: landingInfo.retakeInfo },
    { label: "Online test", value: landingInfo.onlineTestInfo },
    { label: "Official manual", value: landingInfo.handbookName },
  ].filter((fact) => fact.value); // a rule no official page confirmed is left out
  // Official pages read for this state in the last source check (docs/dmv-state-sources).
  const sourceCheck = (DMV_STATE_SOURCES as Record<string, { checked: string; sources: { title: string; url: string }[] }>)[state.code];
  // What this state's own questions cover, from the bank itself.
  const allStateQuestions = (dmvQuestions as Question[]).filter((q) => q.state === state.code);
  const stateQuestionCount = allStateQuestions.length;
  const topicCounts = new Map<string, number>();
  for (const q of allStateQuestions) {
    const label = STATE_TOPIC_LABELS[q.category] ?? "other state laws";
    topicCounts.set(label, (topicCounts.get(label) ?? 0) + 1);
  }
  const stateTopics = [...topicCounts.entries()].map(([label, n]) => ({ label, n })).sort((x, y) => y.n - x.n);

  const neighboringStates = landingInfo.neighboringSlugs
    .map((s) => getStateBySlug(s))
    .filter(Boolean);

  // FAQ data
  const faqItems = [
    {
      question: `How many questions are on the ${state.name} permit test?`,
      answer: `The ${state.name} ${state.dmvName} written knowledge test has ${state.writtenTestQuestions} questions. You need to answer at least ${rawPassing} correctly (${state.passingScore}%) to pass. Tigertest provides 200 practice questions to thoroughly prepare you.${landingInfo.passRule ? ` ${landingInfo.passRule}` : ""}`,
    },
    {
      question: `What score do I need to pass the ${state.name} DMV test?`,
      answer: `You need a score of ${state.passingScore}% or higher to pass the ${state.name} ${state.dmvName} written test. That means getting at least ${rawPassing} out of ${state.writtenTestQuestions} questions correct.${landingInfo.passRule ? ` ${landingInfo.passRule}` : ""}`,
    },
    {
      question: `Can I take the ${state.name} permit test online?`,
      answer: landingInfo.onlineTestInfo,
    },
    {
      question: `How old do I have to be to get a learner's permit in ${state.name}?`,
      answer: `In ${state.name}, you can apply for a learner's permit at ${permitAgeText(state.minPermitAge, "en")}. You must pass the written knowledge test and a vision screening to receive your permit.`,
    },
    {
      question: `What happens if I fail the ${state.name} permit test?`,
      answer: landingInfo.retakeInfo,
    },
    ...(landingInfo.seo?.faq ?? []),
  // A line no official page confirmed is left empty in the data and not asked here.
  ].filter((item) => item.answer);

  // JSON-LD: FAQ schema
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  // Hand-bumped in lib/seoDates.ts when the state pages change, so the
  // date does not move on every deploy.
  const lastModifiedIso = STATE_PAGES_UPDATED_AT;

  // JSON-LD: WebApplication / LearningResource schema with publish + modified
  // dates so AI engines treat the page as fresh and citable.
  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": ["WebApplication", "LearningResource"],
    name: `${state.name} DMV Practice Test - Tigertest`,
    description: `Free ${state.name} DMV practice test with 200 questions based on the official ${state.dmvName} driver's manual.`,
    url: `${siteUrl}/${state.slug}-dmv-practice-test`,
    inLanguage: "en-US",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    educationalLevel: "Beginner",
    learningResourceType: "Practice test",
    teaches: `${state.name} DMV written knowledge test material`,
    datePublished: STATE_PAGE_PUBLISHED_AT,
    dateModified: lastModifiedIso,
    author: {
      "@type": "Organization",
      name: "Tigertest",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Tigertest",
      url: siteUrl,
      logo: `${siteUrl}/tiger.png`,
    },
    offers: examOffers("dmv"),
  };

  // JSON-LD: BreadcrumbList schema
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: `${state.name} DMV Practice Test`,
        item: `${siteUrl}/${state.slug}-dmv-practice-test`,
      },
    ],
  };

  return (
    <div className="flex-1 bg-white dark:bg-gray-900 relative">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      <div className="relative container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        {/* Breadcrumb */}
        <nav
          className="text-sm text-gray-500 dark:text-gray-400 mb-6"
          aria-label="Breadcrumb"
        >
          <ol className="flex items-center gap-1 flex-wrap">
            <li>
              <Link href="/" className="hover:text-brand">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="h-3 w-3 inline" />
            </li>
            <li>
              <Link
                href="/practice-tests-by-state"
                className="hover:text-brand"
              >
                Practice Tests by State
              </Link>
            </li>
            <li>
              <ChevronRight className="h-3 w-3 inline" />
            </li>
            <li className="text-gray-900 dark:text-gray-50 font-medium">{state.name}</li>
          </ol>
        </nav>

        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            {landingInfo.seo?.h1 ?? `Free ${state.name} Permit Practice Test 2027`}
          </h1>
          <PracticeReview examId={`dmv-${state.code.toLowerCase()}`} lang="en" />
          <DmvRuleChange code={state.code} lang="en" />
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 mb-8 max-w-2xl mx-auto">
            {DMV_FREE_COUNTS.questions} practice questions written from the official {landingInfo.handbookName},{" "}
            {stateQuestionCount} of them on {state.name} law. Free to start, no account needed.
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              Start Practicing Free
            </Link>
          </Button>
          {tryQuestion && <DmvStateTry q={tryQuestion} stateCode={state.code} />}
        </div>

        {/* State Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <FileText className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {state.writtenTestQuestions}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Questions on Test</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <Target className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {state.passingScore}%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Passing Score</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <Clock className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {state.minPermitAge}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Min. Permit Age</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <AlertCircle className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {rawPassing}/{state.writtenTestQuestions}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Correct to Pass</div>
            </CardContent>
          </Card>
        </div>

        {/* The real test at a glance: one fact per row, each from the state's own figures
            (data/states.ts, data/stateLandingData.ts), with the official manual as the source. */}
        <Card className="mb-12">
          <CardContent className="p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">
              {state.name} {state.dmvName} Written Test: What You Need to
              Know
            </h2>

            <dl className="divide-y divide-gray-100 dark:divide-gray-800 mb-4">
              {examFacts.map((fact) => (
                <div key={fact.label} className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{fact.label}</dt>
                  <dd className="mt-1 sm:mt-0 sm:col-span-2 text-gray-800 dark:text-gray-100">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
              Rules change, so confirm them in the{" "}
              <a
                href={landingInfo.handbookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand-dark hover:text-brand-darker font-medium underline underline-offset-2"
              >
                official manual
                <ExternalLink className="h-3 w-3" />
              </a>{" "}
              before your test.
            </p>
            {sourceCheck && (
              <p className="text-sm text-gray-500 dark:text-gray-400 -mt-4 mb-8">
                Official pages last read on{" "}
                {new Date(`${sourceCheck.checked}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}:{" "}
                {sourceCheck.sources.map((source, index) => (
                  <span key={source.url}>
                    {index > 0 && ", "}
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand-dark">
                      {source.title}
                    </a>
                  </span>
                ))}
                .
              </p>
            )}

            <div className="space-y-6">
              {landingInfo.notableRules.length > 0 && (
              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">
                  {state.name} Rules to Know
                </h3>
                <ul className="space-y-2">
                  {landingInfo.notableRules.map((rule, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 dark:text-gray-300">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
              )}

              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">
                  Official Driver&apos;s Manual
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-3">
                  The {state.name} permit test is written from the{" "}
                  <strong>{landingInfo.handbookName}</strong>, and so are
                  Tigertest&apos;s {state.name} questions. Read it first.
                </p>
                <a
                  href={landingInfo.handbookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand-dark hover:text-brand-darker font-medium"
                >
                  <BookOpen className="h-4 w-4" />
                  Download the {landingInfo.handbookName}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {landingInfo.examManualChapters && (
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">
                    Which Manual Chapters the Test Covers
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {landingInfo.examManualChapters}
                  </p>
                </div>
              )}

              {landingInfo.relatedCourse && (
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">
                    {landingInfo.relatedCourse.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-3">
                    {landingInfo.relatedCourse.text}
                  </p>
                  <Link
                    href={landingInfo.relatedCourse.href}
                    className="inline-flex items-center gap-2 text-brand-dark hover:text-brand-darker font-medium"
                  >
                    {landingInfo.relatedCourse.linkText}
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* What the practice holds for this state: counts from the bank, topics from its own questions. */}
        <Card className="mb-12">
          <CardContent className="p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">
              What&apos;s Included in Our {state.name} Practice Test
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-200">
                  <strong>{DMV_FREE_COUNTS.questions} practice questions</strong>: {DMV_FREE_COUNTS.questions - stateQuestionCount} on
                  the signs, signals and rules of the road every state tests, and{" "}
                  {stateQuestionCount} on {state.name}&apos;s own laws
                </span>
              </li>
              {stateTopics.length > 0 && (
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-200">
                    <strong>{state.name} law by topic</strong>: {stateTopics.map((t) => `${t.label} (${t.n})`).join(", ")}
                  </span>
                </li>
              )}
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-200">
                  <strong>{DMV_FREE_COUNTS.tests} practice tests</strong> of 50 questions
                  each. The real {state.dmvName} test has {state.writtenTestQuestions}
                  {state.writtenTestQuestions < 50 ? ", so each practice test covers more ground than the real one" : ""}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-200">
                  <strong>Training sets</strong> that explain every answer and
                  bring back the questions you miss until you get them right
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-200">
                  <strong>Free to start</strong>: {DMV_FREE_COUNTS.freeQuestions} questions
                  and {DMV_FREE_COUNTS.freeTests} practice tests with no account. Premium
                  opens the rest with one payment
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* CTA Banner */}
        <div className="text-center bg-gradient-to-br from-brand to-brand-hover rounded-2xl p-8 md:p-12 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Practice for Your {state.name} Permit Test?
          </h2>
          <p className="text-brand-light text-lg mb-6">
            {DMV_FREE_COUNTS.questions} questions, {stateQuestionCount} of them on {state.name} law. Free to
            start, no account needed.
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-white dark:bg-gray-900 text-brand-dark hover:bg-gray-100 dark:hover:bg-gray-800 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              Start Practicing Free
            </Link>
          </Button>
        </div>

        <DmvSampleQuestions
          questions={stateQuestions}
          stateName={state.name}
          path={`/${state.slug}-dmv-practice-test`}
          missed={missed.questions}
        />

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            Frequently Asked Questions About the {state.name} DMV Test
          </h2>
          <div className="space-y-6">
            {faqItems.map((item, i) => (
              <div key={i}>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">
                  {item.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* The same state's page in other languages: plain links, since the switcher is a menu. */}
        <p className="mb-12 text-sm text-gray-600 dark:text-gray-300">
          {state.name} practice test in other languages:{" "}
          <Link href={`/es/${state.slug}-examen-practica-dmv`} hrefLang="es" className="text-brand-dark underline underline-offset-2">Español</Link>
          {isViState(state.code) && <> · <Link href={`/vi/${state.slug}-thi-thu-dmv`} hrefLang="vi" className="text-brand-dark underline underline-offset-2">Tiếng Việt</Link></>}
          {isKoState(state.code) && <> · <Link href={`/ko/${state.slug}-dmv-pilgi-siheom`} hrefLang="ko" className="text-brand-dark underline underline-offset-2">한국어</Link></>}
          {isZhState(state.code) && <> · <Link href={`/zh/${state.slug}-dmv-bishi-lianxi`} hrefLang="zh-Hans" className="text-brand-dark underline underline-offset-2">中文</Link></>}
        </p>

        {/* Related State Pages */}
        {neighboringStates.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">
              Practice Tests for Nearby States
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {neighboringStates.slice(0, 5).map(
                (neighbor) =>
                  neighbor && (
                    <Link
                      key={neighbor.slug}
                      href={`/${neighbor.slug}-dmv-practice-test`}
                      className="flex items-center justify-between bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl p-4 hover:border-brand-border hover:bg-brand-light transition-colors"
                    >
                      <span className="font-medium text-gray-900 dark:text-gray-50">
                        {neighbor.name}
                      </span>
                      <ChevronRight className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                    </Link>
                  )
              )}
            </div>
          </div>
        )}

        {/* Final CTA */}
        <div className="text-center py-8">
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Ready to start studying for your {state.name} permit test?
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              Start Practicing Free
            </Link>
          </Button>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
            No account required. Start for free.
          </p>
        </div>
      </div>
    </div>
  );
}
