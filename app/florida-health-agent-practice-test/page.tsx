import "@/lib/banks/flhealth";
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

const YEAR = examYear("flhealth");

const siteUrl = SITE_URL;

const title = `Free Florida Health Agent Practice Test ${YEAR}`;
const description =
  "Study for Florida's 2-40 health-only license with 200 original questions. Four shorter 50-question practice tests cover policies, provisions and Florida law.";

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "Florida 2-40 practice test, Florida Health Agent exam, health-only insurance license, 240 license questions",
  alternates: {
    canonical: `${siteUrl}/florida-health-agent-practice-test`,
    languages: examLandingAlternates("flhealth"),
  },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/florida-health-agent-practice-test`,
    images: [{ url: shareImageUrl("flhealth"), width: 1200, height: 630, alt: "Florida Health Agent practice questions" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("flhealth")],
    title,
    description,
  },
};

const faq = [
  {
    "q": "Which Florida license does this cover?",
    "a": "This covers the standalone 2-40 Health Agent license. The combined 2-15 Health and Life exam has a different outline."
  },
  {
    "q": "How long is the real health-only exam?",
    "a": "Pearson's current outline specifies 85 scored questions plus 10 unscored pretest questions in two hours. These practice tests are shorter, with 50 questions each."
  },
  {
    "q": "What score do I need to pass?",
    "a": "Pearson's handbook states a 70% pass mark. The practice target is 35 correct out of 50; the real exam has a different question count."
  },
  {
    "q": "Which outline do these questions follow?",
    "a": "The bank follows the outline effective January 1, 2027, as published by Pearson in November 2026. Its topics, weights, question count and time limit are the same as in the 2026 outline. Each practice test samples all seven current domains with rounded counts."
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
      name: "Tigertest Florida Health Agent Practice Test",
      description,
      url: `${siteUrl}/florida-health-agent-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("flhealth", "USD"),
      featureList: ["200 original questions", "Four 50-question tests", "Four topic sets", "Answer explanations"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [...faq.map(({ q, a }) => ({
        "@type": "Question", name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })), classFaqJsonLd("flhealth")],
    },
  ],
};

const contentAreas = [
  { name: "Types of policies", weight: "10 of 50" },
  { name: "Policy provisions, clauses and riders", weight: "9 of 50" },
  { name: "Social insurance", weight: "3 of 50" },
  { name: "Other insurance concepts", weight: "3 of 50" },
  { name: "Field underwriting", weight: "4 of 50" },
  { name: "Florida law common to all lines", weight: "12 of 50" },
  { name: "Florida health insurance law", weight: "9 of 50" },
];

export default function FloridaHealthAgentLandingPage() {
  return (
    <div data-theme="flhealth" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free Florida Health Agent Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/florida-health-agent/dashboard"
            shortName="Florida Health Agent"
            subtitle="200 original questions for the Florida 2-40 health-only license. Four 50-question practice tests. Free to start, no account needed."
            shots={{ mobile: "/landing/flhealth-mobile.png", desktop: "/landing/flhealth-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="flhealth" />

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
                Each shorter practice block mixes 29 general health questions with 21 on Florida law. Aim for 35 correct out of 50.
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
                What Each Florida Health Agent Practice Test Covers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                The current official weights are 19%, 18%, 7%, 6%, 9%, 23% and 18%. These rounded practice counts fit a shorter 50-question block; they do not reproduce the full 85-scored-question exam.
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
                src={getTigerAsset("flhealth", 3)}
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
            How to Study for the Florida Health Agent Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Separate policy purposes</h3>
              <p>Distinguish medical expense reimbursement, income replacement and fixed benefits. Match the product to the loss described.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Track policy provisions</h3>
              <p>Read the payment frequency, grace period and claim requirements together. Different health products have different statutory protections.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Follow the money</h3>
              <p>Separate premiums from deductibles, copayments and coinsurance. Apply the stated policy terms before calculating a benefit.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Identify the Florida duty</h3>
              <p>For a legal question, identify the responsible person, the triggering event and the document or notice required.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          Florida Health Agent Exam Questions
        </h2>
        <div className="space-y-8">
          {faq.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{a}</p>
            </div>
          ))}
          <ExamClassFaq examId="flhealth" />
        </div>
      </div>

      <ExamSampleQuestions examId="flhealth" />

      <ExamRelatedTests examId="flhealth" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Try Your First Florida Health Agent Practice Test</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start with Health Policies and Concepts or try a mixed 50-question practice test.</p>
          <ExamLandingCTA dashboardHref="/florida-health-agent/dashboard" />
        </div>
      </div>
    </div>
  );
}
