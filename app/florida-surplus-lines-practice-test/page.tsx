import "@/lib/banks/flsurplus";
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

const title = "Free Florida Surplus Lines Practice Test 2026";
const description =
  "Study Florida surplus lines insurance with 160 original questions. Four 40-question practice tests cover eligibility, agent responsibilities and licensing.";

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "Florida surplus lines practice test, Florida 1-20 insurance license, excess surplus insurance exam, nonadmitted insurance, FSLSO",
  alternates: {
    canonical: `${siteUrl}/florida-surplus-lines-practice-test`,
  },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/florida-surplus-lines-practice-test`,
    images: [{ url: shareImageUrl("flsurplus"), width: 1200, height: 630, alt: "Florida Surplus Lines practice questions" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("flsurplus")],
    title,
    description,
  },
};

const faq = [
  {
    "q": "Which Florida exam does this cover?",
    "a": "This covers the Florida surplus lines insurance exam, including preparation for the resident 1-20 Surplus Lines Agent license. General lines insurance has a separate scope and exam."
  },
  {
    "q": "How long is the real surplus lines exam?",
    "a": "Pearson's current outline specifies 40 scored questions plus 10 unscored pretest questions in one hour. Each practice test has 40 questions, matching the scored portion, with no unscored items or exam clock."
  },
  {
    "q": "What score do I need to pass?",
    "a": "Pearson's candidate handbook states a 70% pass mark. The practice target is 28 correct answers out of 40."
  },
  {
    "q": "Which outline do these questions follow?",
    "a": "The bank follows the outline effective January 1, 2026, in the November 2026 Pearson publication. Each practice test uses the exact 18/18/4 split across eligibility and administration, agent responsibilities and licensing. The next outline edition takes effect January 1, 2027."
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
      name: "Tigertest Florida Surplus Lines Practice Test",
      description,
      url: `${siteUrl}/florida-surplus-lines-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("flsurplus", "USD"),
      featureList: ["160 original questions", "Four 40-question tests", "Four topic sets", "Answer explanations"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [...faq.map(({ q, a }) => ({
        "@type": "Question", name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })), classFaqJsonLd("flsurplus")],
    },
  ],
};

const contentAreas = [
  {
    "name": "Florida eligibility and administration rules",
    "weight": "18 of 40 (45%)"
  },
  {
    "name": "Agent responsibilities",
    "weight": "18 of 40 (45%)"
  },
  {
    "name": "Agent licensing",
    "weight": "4 of 40 (10%)"
  }
];

export default function FloridaSurplusLinesLandingPage() {
  return (
    <div data-theme="flsurplus" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free Florida Surplus Lines Practice Test 2026
          </h1>
          <ExamLandingHero
            dashboardHref="/florida-surplus-lines/dashboard"
            shortName="Florida Surplus Lines"
            subtitle="160 original questions for Florida surplus lines insurance licensing. Four 40-question practice tests. Free to start, no account needed."
            shots={{ mobile: "/landing/flsurplus-mobile.png", desktop: "/landing/flsurplus-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="flsurplus" />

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
                Each untimed test has 18 questions on eligibility and administration, 18 on agent responsibilities and four on licensing. Aim for 28 correct out of 40.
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
                What Each Florida Surplus Lines Practice Test Covers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Each practice test matches the official scored-question count and domain weights: 45%, 45% and 10%. The real exam also includes 10 unscored pretest questions and a one-hour limit; this practice includes neither.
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
                src={getTigerAsset("flsurplus", 1)}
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
            How to Study for the Florida Surplus Lines Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Check eligibility first</h3>
              <p>Separate insurer eligibility from the requirements for exporting a particular risk. Identify the applicable Florida surplus lines rule before selecting an answer.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Track placement and records</h3>
              <p>Connect each placement step to the records, policy documents and reporting duties it creates. Keep the responsible party clear.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Follow the money</h3>
              <p>Distinguish premiums, taxes, service fees and assessments. Use the stated facts to identify which obligation the question concerns.</p>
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
          Florida Surplus Lines Exam Questions
        </h2>
        <div className="space-y-8">
          {faq.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{a}</p>
            </div>
          ))}
          <ExamClassFaq examId="flsurplus" />
        </div>
      </div>

      <ExamSampleQuestions examId="flsurplus" />

      <ExamRelatedTests examId="flsurplus" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Try Your First Florida Surplus Lines Practice Test</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start with Eligibility and Administration or try a mixed 40-question practice test.</p>
          <ExamLandingCTA dashboardHref="/florida-surplus-lines/dashboard" />
        </div>
      </div>
    </div>
  );
}
