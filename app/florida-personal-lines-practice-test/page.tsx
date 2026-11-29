import "@/lib/banks/flpersonal";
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
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { examOffers } from "@/lib/examSeo";

const siteUrl = SITE_URL;

const title = "Free Florida Personal Lines Practice Test 2026";
const description =
  "Study for Florida's 20-44 Personal Lines Agent license with 200 original questions. Four shorter 50-question tests cover personal policies, concepts and Florida law.";

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "Florida 20-44 practice test, Florida Personal Lines Agent exam, 2044 insurance license, homeowners insurance, personal auto insurance",
  alternates: {
    canonical: `${siteUrl}/florida-personal-lines-practice-test`,
  },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/florida-personal-lines-practice-test`,
    images: [{ url: shareImageUrl("flpersonal"), width: 1200, height: 630, alt: "Florida Personal Lines practice questions" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("flpersonal")],
    title,
    description,
  },
};

const faq = [
  {
    "q": "Which Florida license does this cover?",
    "a": "This covers the 20-44 Personal Lines Agent license for personal noncommercial property and casualty risks. The Florida 2-20 general lines exam has a different scope and outline."
  },
  {
    "q": "How long is the real personal lines exam?",
    "a": "Pearson's current outline specifies 100 scored questions plus 8 unscored pretest questions in two hours. These practice tests are shorter, with 50 questions each, no pretest items and no exam clock."
  },
  {
    "q": "What score do I need to pass?",
    "a": "Pearson's handbook states a 70% pass mark. The practice target is 35 correct out of 50; the real exam has a different question count."
  },
  {
    "q": "Which outline do these questions follow?",
    "a": "The bank follows the outline effective January 1, 2026, on PDF pages 17-19 of the November 2026 Pearson publication. A new outline takes effect January 1, 2027. Each practice test samples all six current domains with rounded counts."
  },
  {
    "q": "How much practice is free?",
    "a": "Start with a free topic set or the first practice test. Premium is a one-time US $9.99 purchase that unlocks the remaining locked steps and full statistics."
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Tigertest", url: siteUrl },
    {
      "@type": "WebApplication",
      name: "Tigertest Florida Personal Lines Practice Test",
      description,
      url: `${siteUrl}/florida-personal-lines-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("flpersonal", "USD"),
      featureList: ["200 original questions", "Four 50-question tests", "Four topic sets", "Answer explanations"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [...faq.map(({ q, a }) => ({
        "@type": "Question", name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })), classFaqJsonLd("flpersonal")],
    },
  ],
};

const contentAreas = [
  {
    "name": "Types of Property Policies",
    "weight": "5 of 50 (10%)"
  },
  {
    "name": "Types of Casualty Policies",
    "weight": "7 of 50 (14%)"
  },
  {
    "name": "Insurance Terms and Concepts",
    "weight": "14 of 50 (28%)"
  },
  {
    "name": "Policy Provisions and Contract Law",
    "weight": "12 of 50 (24%)"
  },
  {
    "name": "Florida Rules Common to All Lines",
    "weight": "7 of 50 (14%)"
  },
  {
    "name": "Florida Personal Lines Rules",
    "weight": "5 of 50 (10%)"
  }
];

export default function FloridaPersonalLinesLandingPage() {
  return (
    <div data-theme="flpersonal" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free Florida Personal Lines Practice Test 2026
          </h1>
          <ExamLandingHero
            dashboardHref="/florida-personal-lines/dashboard"
            shortName="Florida Personal Lines"
            subtitle="200 original questions for the Florida 20-44 Personal Lines Agent license. Four 50-question practice tests. Free to start, no account needed."
            shots={{ mobile: "/landing/flpersonal-mobile.png", desktop: "/landing/flpersonal-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="flpersonal" />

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
                Each shorter practice block mixes 38 questions on policies, concepts and provisions with 12 on Florida law. Aim for 35 correct out of 50.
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
                What Each Florida Personal Lines Practice Test Covers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                The current official weights are 10%, 13%, 28%, 24%, 15% and 10%. The rounded practice counts below fit a shorter 50-question block; they do not reproduce the full 100-scored-question exam.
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
                src={getTigerAsset("flpersonal", 1)}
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4">We Just Launched</h2>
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
            How to Study for the Florida Personal Lines Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Separate property and liability</h3>
              <p>Identify whose property was damaged and who may be legally responsible. Match the facts to the relevant personal insurance coverage.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Read the policy structure</h3>
              <p>Review declarations, insuring agreements, exclusions and conditions together. Check endorsements and the form named in each question.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Work through the loss</h3>
              <p>Distinguish replacement cost, actual cash value and liability damages. Apply the stated deductible and limit before choosing an amount.</p>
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
          Florida Personal Lines Exam Questions
        </h2>
        <div className="space-y-8">
          {faq.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{a}</p>
            </div>
          ))}
          <ExamClassFaq examId="flpersonal" />
        </div>
      </div>

      <ExamSampleQuestions examId="flpersonal" />

      <ExamRelatedTests examId="flpersonal" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Try Your First Florida Personal Lines Practice Test</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start with Property and Casualty Policies or try a mixed 50-question practice test.</p>
          <ExamLandingCTA dashboardHref="/florida-personal-lines/dashboard" />
        </div>
      </div>
    </div>
  );
}
