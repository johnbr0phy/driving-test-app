import "@/lib/banks/nyctlc";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { Metadata } from "next";
import Image from "next/image";
import { getTigerAsset } from "@/lib/tigerAssets";
import { Smartphone, Monitor } from "lucide-react";
import { ExamLandingHero, ExamLandingCTA } from "@/components/exam/ExamLandingHero";
import { ExamFacts } from "@/components/exam/ExamFacts";
import { ExamRelatedTests } from "@/components/exam/ExamRelatedTests";
import { ExamClassFaq, classFaqJsonLd } from "@/components/exam/ExamClassFaq";
import { SITE_URL } from "@/lib/siteUrl";
import { usPremiumPriceText } from "@/lib/pricing";
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { examLandingAlternates, examOffers } from "@/lib/examSeo";
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("nyctlc");

const siteUrl = SITE_URL;

const title = `Free NYC TLC Driver Practice Test ${YEAR}`;
const description =
  "Study for the NYC TLC Driver License exam with 200 original English questions on licensing, passenger service, accessibility, safe driving and geography.";

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "NYC TLC practice test, TLC driver license exam, New York City taxi exam, TLC PSI practice questions",
  alternates: {
    canonical: `${siteUrl}/nyc-tlc-practice-test`,
    languages: examLandingAlternates("nyctlc"),
  },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/nyc-tlc-practice-test`,
    images: [{ url: shareImageUrl("nyctlc"), width: 1200, height: 630, alt: "NYC TLC Driver practice questions" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("nyctlc")],
    title,
    description,
  },
};

const faq = [
  {
    "q": "What is the real TLC exam format?",
    "a": "PSI gives the TLC Driver License exam on a computer. It has 80 multiple-choice questions and allows up to two hours. These practice blocks are shorter, with 50 questions each. They do not simulate the supplied atlas or Manhattan address-key exercises."
  },
  {
    "q": "What score do I need to pass?",
    "a": "The TLC requires 56 correct answers out of 80, or 70%. The same percentage is 35 correct out of 50 on each practice test."
  },
  {
    "q": "Which topics do these questions cover?",
    "a": "Practice covers licensing, vehicle requirements, passenger service, accessibility, Vision Zero safety and New York City geography. The practice counts are an editorial allocation; TLC does not publish numerical topic weights."
  },
  {
    "q": "Does this replace the TLC courses?",
    "a": "No. This English question bank supports study alongside the required TLC driver license course and passenger assistance and WAV training. Classroom attendance, hands-on wheelchair securement and the official PSI exam remain separate requirements."
  },
  {
    "q": "How much practice is free?",
    "a": `Start with a free topic set or the first practice test. Premium is a one-time US ${usPremiumPriceText()} purchase that unlocks the remaining locked steps and full statistics.`
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest NYC TLC Driver Practice Test",
      description,
      url: `${siteUrl}/nyc-tlc-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("nyctlc", "USD"),
      featureList: ["200 original questions", "Four 50-question tests", "Four topic sets", "Answer explanations"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [...faq.map(({ q, a }) => ({
        "@type": "Question", name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })), classFaqJsonLd("nyctlc")],
    },
  ],
};

const contentAreas = [
  {
    "name": "Licensing and Driver Duties",
    "weight": "9 of 50"
  },
  {
    "name": "Vehicle and Equipment",
    "weight": "6 of 50"
  },
  {
    "name": "Passenger Service and Operations",
    "weight": "8 of 50"
  },
  {
    "name": "Accessibility and WAV Service",
    "weight": "6 of 50"
  },
  {
    "name": "Vision Zero and Safe Driving",
    "weight": "11 of 50"
  },
  {
    "name": "New York City Geography",
    "weight": "10 of 50"
  }
];

export default function NycTlcLandingPage() {
  return (
    <div data-theme="nyctlc" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free NYC TLC Driver Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/nyc-tlc/dashboard"
            shortName="NYC TLC Driver"
            subtitle="200 original English questions for the NYC TLC Driver License exam. Four 50-question practice tests. Free to start, no account needed."
            shots={{ mobile: "/landing/nyctlc-mobile.png", desktop: "/landing/nyctlc-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="nyctlc" />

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
                Choose a topic and read the explanation after each answer. Revisit missed questions from your dashboard.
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
                Each shorter practice block mixes all six topics. Aim for 35 correct out of 50, then review the explanations for missed questions.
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
                What Each NYC TLC Driver Practice Test Covers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                TLC does not publish numerical topic weights. These editorial counts sample the current course topics and study guide scope in shorter 50-question blocks. The real exam has 80 questions.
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
                src={getTigerAsset("nyctlc", 3)}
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
            How to Study for the NYC TLC Driver Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Separate the vehicle rules</h3>
              <p>Distinguish yellow taxis, green taxis and for-hire vehicles. Identify the vehicle type before applying a pickup or equipment rule.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Practice passenger service</h3>
              <p>Review service refusals, passenger requests and accessible service. Use the explanations to understand which duty applies.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Connect safety and geography</h3>
              <p>Study safe driving decisions alongside boroughs, crossings and major destinations. Revisit the topics behind your missed answers.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Use your course materials</h3>
              <p>Read the official TLC materials and complete the required classroom and WAV training. Online questions do not replace hands-on wheelchair securement practice.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          NYC TLC Driver Exam Questions
        </h2>
        <div className="space-y-8">
          {faq.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{a}</p>
            </div>
          ))}
          <ExamClassFaq examId="nyctlc" />
        </div>
      </div>

      <ExamSampleQuestions examId="nyctlc" />

      <ExamRelatedTests examId="nyctlc" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Try Your First NYC TLC Driver Practice Test</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start with Licensing and Vehicle Rules or try a mixed 50-question practice test.</p>
          <ExamLandingCTA dashboardHref="/nyc-tlc/dashboard" />
        </div>
      </div>
    </div>
  );
}
