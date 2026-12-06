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
import type { Question } from "@/types";
import { examRedirectSlugs, examRedirectTarget } from "@/lib/examAppRoute";

const siteUrl = SITE_URL;

// Original publish date for state DMV practice test pages. Bump only on a
// major content refactor — schema requires a real, stable publishedAt.
const STATE_PAGE_PUBLISHED_AT = "2026-03-13";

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
  const title = seo?.title ?? `${state.name} Permit Practice Test 2026 - Free DMV Practice Test | Tigertest`;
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
  const stateQuestions = (dmvQuestions as Question[]).filter((q) => q.state === state.code && q.questionId !== tryQuestion?.questionId);
  const missed = await stateMostMissed(stateQuestions.map((q) => q.questionId), 6);

  const rawPassing = state.passCount;

  const neighboringStates = landingInfo.neighboringSlugs
    .map((s) => getStateBySlug(s))
    .filter(Boolean);

  // FAQ data
  const faqItems = [
    {
      question: `How many questions are on the ${state.name} permit test?`,
      answer: `The ${state.name} ${state.dmvName} written knowledge test has ${state.writtenTestQuestions} questions. You need to answer at least ${rawPassing} correctly (${state.passingScore}%) to pass. Tigertest provides 200 practice questions to thoroughly prepare you.`,
    },
    {
      question: `What score do I need to pass the ${state.name} DMV test?`,
      answer: `You need a score of ${state.passingScore}% or higher to pass the ${state.name} ${state.dmvName} written test. That means getting at least ${rawPassing} out of ${state.writtenTestQuestions} questions correct.`,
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
  ];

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

  // JSON-LD: HowTo schema — targets "how to pass the [state] DMV test" queries.
  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to Pass the ${state.name} DMV Permit Test`,
    description: `Step-by-step guide to passing the ${state.name} ${state.dmvName} written knowledge test on your first try.`,
    totalTime: "PT2H",
    estimatedCost: {
      "@type": "MonetaryAmount",
      currency: "USD",
      value: "0",
    },
    supply: [
      { "@type": "HowToSupply", name: `${landingInfo.handbookName}` },
      { "@type": "HowToSupply", name: "Tigertest practice questions" },
    ],
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Read the official driver's manual",
        text: `Download and read the ${landingInfo.handbookName}. Every question on the ${state.name} permit test is drawn from this manual.`,
        url: landingInfo.handbookUrl,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Practice in training mode",
        text: `Work through Tigertest's 200 ${state.name}-specific practice questions one at a time with instant feedback and explanations for every answer.`,
        url: `${siteUrl}/${state.slug}-dmv-practice-test`,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Take a full timed practice test",
        text: `Simulate the real exam with a 50-question practice test. The ${state.name} ${state.dmvName} test requires ${state.passingScore}% (${rawPassing} of ${state.writtenTestQuestions}) to pass.`,
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Review every wrong answer",
        text: "Re-read the explanation for any question you miss. Tigertest queues missed questions for spaced repetition so you study them more often.",
      },
      {
        "@type": "HowToStep",
        position: 5,
        name: `Schedule your ${state.name} ${state.dmvName} appointment`,
        text: `When you're consistently scoring above ${state.passingScore}% in practice, book your in-person ${state.dmvName} test. Bring required ID, proof of residency, and the application fee.`,
      },
    ],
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

  // Testimonials data (reusing existing social proof from homepage)
  const testimonials = [
    {
      quote: "Used this to help me study. Passed today! Thank you :)",
      author: "Naive_Usual1910",
      source: "Reddit",
    },
    {
      quote: "passed within seven minutes",
      author: "vivacious-vi",
      source: "Reddit",
    },
    {
      quote: "it really helped me prepare, and I passed my exam today",
      author: "Big-Burrito-8765",
      source: "Reddit",
    },
    {
      quote: "felt confident after just studying the previous day",
      author: "JayjayX12",
      source: "Reddit",
    },
    {
      quote: "i passed in 3 minutes",
      author: "Curdled_Cave",
      source: "Reddit",
    },
    {
      quote: "helped a lot",
      author: "WorthEducational523",
      source: "Reddit",
    },
  ];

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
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
            {landingInfo.seo?.h1 ?? `Free ${state.name} Permit Practice Test 2026`}
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 mb-8 max-w-2xl mx-auto">
            The {state.name} {state.dmvName} permit test has{" "}
            <strong>{state.writtenTestQuestions} multiple-choice questions</strong>{" "}
            and requires a <strong>{state.passingScore}% score</strong> ({rawPassing}{" "}
            correct) to pass. Applicants must be at least{" "}
            <strong>{permitAgeText(state.minPermitAge, "en")}</strong>. Tigertest has 200 practice
            questions written from the official {landingInfo.handbookName}: {DMV_FREE_COUNTS.freeQuestions} questions
            and {DMV_FREE_COUNTS.freeTests} practice tests are free, with no account needed.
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

        {/* State-Specific Content Section */}
        <Card className="mb-12">
          <CardContent className="p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">
              {state.name} {state.dmvName} Written Test: What You Need to
              Know
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">
                  Test Format
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  The {state.name} {state.dmvName} written knowledge test
                  consists of{" "}
                  <strong>{state.writtenTestQuestions} multiple-choice questions</strong>{" "}
                  covering traffic laws, road signs, safe driving practices,
                  and {state.name}-specific regulations. You must score at
                  least{" "}
                  <strong>
                    {state.passingScore}% ({rawPassing} correct answers)
                  </strong>{" "}
                  to pass.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">
                  Minimum Age &amp; Eligibility
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  You must be at least{" "}
                  <strong>{permitAgeText(state.minPermitAge, "en")}</strong> to apply for
                  a learner&apos;s permit in {state.name}. You will need to
                  pass the written knowledge test and a vision screening before
                  your permit is issued.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">
                  If You Fail
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {landingInfo.retakeInfo}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">
                  {state.name}-Specific Rules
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

              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">
                  Official Driver&apos;s Manual
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-3">
                  Study the{" "}
                  <strong>{landingInfo.handbookName}</strong> to
                  prepare for the written test. Tigertest&apos;s practice
                  questions are based on the material in this manual.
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
            </div>
          </CardContent>
        </Card>

        {/* What's Included */}
        <Card className="mb-12">
          <CardContent className="p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">
              What&apos;s Included in Our {state.name} Practice Test
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-200">
                  <strong>200 practice questions</strong> covering all topics
                  on the {state.dmvName} written test, including{" "}
                  {state.name}-specific laws
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-200">
                  <strong>4 full practice tests</strong> with 50 questions
                  each, simulating the real {state.dmvName} exam experience
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-200">
                  <strong>Training mode</strong> with instant feedback and
                  detailed explanations for every answer
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-200">
                  <strong>Progress tracking</strong> to see your pass
                  probability increase as you study
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-200">
                  <strong>Mobile-friendly</strong> — study on your phone in
                  bed, on the couch, or anywhere else
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* CTA Banner */}
        <div className="text-center bg-gradient-to-br from-brand to-brand-hover rounded-2xl p-8 md:p-12 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Pass Your {state.name} DMV Test?
          </h2>
          <p className="text-brand-light text-lg mb-6">
            Join thousands of {state.name} drivers who passed on their first
            try with Tigertest
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-white dark:bg-gray-900 text-brand-dark hover:bg-gray-100 dark:hover:bg-gray-800 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              Start Practicing Now — It&apos;s Free
            </Link>
          </Button>
        </div>

        {/* Testimonials */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6 text-center">
            What Students Are Saying
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl p-5"
              >
                <p className="text-gray-800 dark:text-gray-100 mb-3 italic">
                  &quot;{t.quote}&quot;
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{t.author}</p>
              </div>
            ))}
          </div>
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
