import "@/lib/banks/ukmotb";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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

const title = "Free MOT Tester Group B Practice Test 2026/27";
const metaDescription = "Study with 120 original MOT Tester Group B questions for the 2026/27 annual assessment. Four 30-question practice tests. Free to start.";
const description = "Four untimed 30-question MOT Tester Group B practice tests and four topic training sets for the 2026/27 annual assessment in Great Britain.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords: "MOT tester annual assessment, Group B MOT practice test, DVSA 2026 2027, MOT testing guide, MOT inspection manual, braking, lighting",
  alternates: { canonical: `${siteUrl}/mot-tester-group-b-practice-test` },
  openGraph: {
    title, description: metaDescription,
    url: `${siteUrl}/mot-tester-group-b-practice-test`,
    images: [{ url: shareImageUrl("ukmotb"), width: 1200, height: 630, alt: "Tigertest MOT Tester Group B practice" }],
    siteName: "Tigertest", type: "website", locale: "en_GB",
  },
  twitter: { card: "summary_large_image", images: [shareImageUrl("ukmotb")], title, description: metaDescription },
};

const faqs = [
  {
    "question": "Who is this MOT tester practice for?",
    "answer": "This practice covers the 2026/27 DVSA MOT tester annual assessment for Group B cars and passenger vehicles in Great Britain. It does not cover Group A motorcycles or the separate MOT arrangements in Northern Ireland."
  },
  {
    "question": "What is the real annual assessment format?",
    "answer": "The annual assessment has 30 online multiple-choice questions and usually takes around one hour. You can use your training notes and the MOT inspection manual during the assessment. These practice tests are untimed."
  },
  {
    "question": "What is the pass mark for 2026/27?",
    "answer": "From 1 April 2026 to 31 March 2027, the pass mark is 80%, equivalent to 24 correct answers out of 30. Tigertest uses the same target for each practice test."
  },
  {
    "question": "What topics do the practice tests cover?",
    "answer": "Each test follows the published Group B allocation: four lighting and electrical questions, five tester duties and procedures questions, five braking questions, twelve inspection questions, and four questions on previous training topics. The 120 original practice questions support study; Tigertest does not deliver the official annual assessment."
  },
  {
    "question": "What is free and what does Premium add?",
    "answer": "Start without an account. The first two training sets contain 52 questions, and Practice Tests 1 and 2 are free. A one-time £7.99 Premium purchase opens the other 68 training questions, Practice Tests 3 and 4, full progress statistics and Super Amazing Mode."
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free MOT Tester Group B Practice Test",
      description,
      url: `${siteUrl}/mot-tester-group-b-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("ukmotb", "GBP"),
      featureList: ["120 original practice questions", "4 topic training sets", "4 practice tests of 30 questions", "Explanations and saved progress"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Tigertest", url: siteUrl },
    {
      "@type": "FAQPage",
      mainEntity: [
        ...faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
        classFaqJsonLd("ukmotb"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "Lighting and Electrical Equipment", weight: "4 of 30" },
  { name: "Tester Duties and Procedures", weight: "5 of 30" },
  { name: "Braking Requirements", weight: "5 of 30" },
  { name: "Tyres, Suspension and Emissions", weight: "12 of 30" },
  { name: "Previous Training Topics", weight: "4 of 30" },
];

export default function MotTesterGroupBLandingPage() {
  return (
    <div data-theme="ukmotb" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free MOT Tester Group B Practice Test 2026/27
          </h1>
          <ExamLandingHero
            dashboardHref="/mot-tester-group-b/dashboard"
            shortName="MOT Tester Group B"
            subtitle="120 original questions for the 2026/27 MOT Tester Group B annual assessment. Free to start, no account needed."
            shots={{ mobile: "/landing/ukmotb-mobile.png", desktop: "/landing/ukmotb-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="ukmotb" />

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
                Four topic sets cover lighting and previous topics, tester duties, braking, and tyres, suspension and emissions. Train by topic, then try a mixed test. Missed questions return for review.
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
                Four untimed 30-question tests use an 80% target, requiring 24 correct. Each test follows the published 2026/27 Group B topic allocation, and every answer is explained.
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
                What the 2026/27 Group B Assessment Covers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                The counts below follow DVSA&apos;s published allocation for the 2026/27 Group B annual assessment. Study the current MOT testing guide and inspection manual alongside each explanation. Instructors can organise practice at{" "}
                <Link href="/teach" className="text-brand-dark hover:text-brand-darker underline">tigertest.io/teach</Link>
                {" "}and review their class&apos;s progress.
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
                src={getTigerAsset("ukmotb", 1)}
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
            How to Study for MOT Tester Group B
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Find the relevant manual section</h3>
              <p>
                Keep the current MOT inspection manual close while practising. Locate the section behind each answer and check the vehicle, component and inspection conditions it applies to.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Review tester duties and procedures</h3>
              <p>
                Use the MOT testing guide to study tester responsibilities, records and test procedures. Keep procedural decisions separate from the technical inspection criteria in the manual.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Apply the inspection criteria</h3>
              <p>
                Practise lighting, brakes, tyres, suspension and emissions. Read the stated vehicle details carefully, then check the applicable method of inspection and defect criteria in the manual.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Revisit previous topics and missed answers</h3>
              <p>
                The annual assessment also includes previous training topics. After each test, return to your missed answers and update your notes using current official guidance. Complete your required annual training and assessment through the appropriate provider.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          MOT Tester Group B Questions
        </h2>
        <div className="space-y-8">
          {faqs.map(({ question, answer }) => (
            <div key={question}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{question}</h3>
              <p className="text-gray-600 dark:text-gray-300">{answer}</p>
            </div>
          ))}
          <ExamClassFaq examId="ukmotb" />
        </div>
      </div>

      <ExamSampleQuestions examId="ukmotb" />

      <ExamRelatedTests examId="ukmotb" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Try Your First MOT Tester Group B Practice Test</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start with Lighting and Previous Topics, then try a 30-question practice test. Free to start, no account needed.</p>
          <ExamLandingCTA dashboardHref="/mot-tester-group-b/dashboard" />
        </div>
      </div>
    </div>
  );
}
