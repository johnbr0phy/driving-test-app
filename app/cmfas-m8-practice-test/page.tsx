import "@/lib/banks/sgm8";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { Metadata } from "next";
import Image from "next/image";
import { getTigerAsset } from "@/lib/tigerAssets";
import { Smartphone, Monitor } from "lucide-react";
import { ExamLandingHero, ExamLandingCTA } from "@/components/exam/ExamLandingHero";
import { ExamFacts } from "@/components/exam/ExamFacts";
import { ExamRelatedTests } from "@/components/exam/ExamRelatedTests";
import { SITE_URL } from "@/lib/siteUrl";
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { examOffers } from "@/lib/examSeo";
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("sgm8");

const siteUrl = SITE_URL;

const title = `Free CMFAS M8 Practice Test ${YEAR}`;
const description =
  "Prepare for Singapore CMFAS Module 8 with 200 original questions on investment assets, risk and return, unit trusts and fund products.";

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "CMFAS M8 practice test, SCI module 8, collective investment schemes exam, Singapore M8 mock exam",
  alternates: {
    canonical: `${siteUrl}/cmfas-m8-practice-test`,
  },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/cmfas-m8-practice-test`,
    images: [{ url: shareImageUrl("sgm8"), width: 1200, height: 630, alt: "CMFAS M8 practice questions" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("sgm8")],
    title,
    description,
  },
};

const faq = [
  { q: "Which paper does this cover?", a: "These tests cover the Singapore College of Insurance standalone Module 8, Collective Investment Schemes. SCI also offers M8A and a combined CM-CIS examination." },
  { q: "How many questions are on M8?", a: "SCI gives candidates one hour for 50 multiple-choice questions. The exam is closed-book, in English and taken on a computer." },
  { q: "What score do I need to pass?", a: "SCI requires 70%, or 35 correct answers out of 50. Each correct answer earns one mark. An incorrect or blank answer earns zero." },
  { q: "How are the practice tests organised?", a: "Each form draws on all eight syllabus chapters. Tigertest groups the two investment-assets chapters together and sets its own topic counts." },
  { q: "How much practice is free?", a: "Start with a free topic set or the first practice test. Premium unlocks the remaining locked steps and full statistics." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest CMFAS M8 Practice Test",
      description,
      url: `${siteUrl}/cmfas-m8-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("sgm8", "SGD"),
      featureList: ["200 original questions", "Four 50-question tests", "Four topic sets", "Answer explanations"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

const contentAreas = [
  { name: "Investment assets", weight: "8 of 50" },
  { name: "Financial markets", weight: "6 of 50" },
  { name: "Risk and return", weight: "6 of 50" },
  { name: "Time value of money", weight: "6 of 50" },
  { name: "Investment considerations", weight: "6 of 50" },
  { name: "Unit trusts", weight: "9 of 50" },
  { name: "Fund products", weight: "9 of 50" },
];

export default function CmfasM8LandingPage() {
  return (
    <div data-theme="sgm8" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free CMFAS M8 Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/cmfas-m8/dashboard"
            shortName="CMFAS M8"
            subtitle="200 original CMFAS M8 questions. Four 50-question practice tests. Free to start, no account needed."
            shots={{ mobile: "/landing/sgm8-mobile.png", desktop: "/landing/sgm8-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="sgm8" />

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
                Try a 50-question paper across all seven practice topics. Aim for 35 correct to reach the SCI pass mark.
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
                What Each CMFAS M8 Practice Test Covers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                SCI lists eight chapters. We combine the two investment-assets chapters below. These are Tigertest&apos;s practice counts.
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
                src={getTigerAsset("sgm8", 3)}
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
            How to Study for the CMFAS M8 Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Trace a fund transaction</h3>
              <p>Write down what the investor pays, which charge goes to the distributor and how many units the remaining cash buys.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Set out a timeline</h3>
              <p>For a present-value problem, mark the date of each cash flow. Match the interest rate and the number of periods before calculating.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Identify the risk</h3>
              <p>Ask what changed in the scenario. A movement in interest rates, a currency conversion and an issuer missing a payment affect an investor in different ways.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Compare like with like</h3>
              <p>Read the fund mandate, benchmark and reporting period before comparing two return figures.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          CMFAS M8 Exam Questions
        </h2>
        <div className="space-y-8">
          {faq.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{a}</p>
            </div>
          ))}
        </div>
      </div>

      <ExamSampleQuestions examId="sgm8" />

      <ExamRelatedTests examId="sgm8" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Try Your First CMFAS M8 Practice Test</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start with investment assets and markets or take a full 50-question practice test.</p>
          <ExamLandingCTA dashboardHref="/cmfas-m8/dashboard" />
        </div>
      </div>
    </div>
  );
}
