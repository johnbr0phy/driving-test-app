import "@/lib/banks/fdnys95";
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

const title = "Free FDNY S-95 Practice Test 2026";
const metaDescription =
  "Study for the FDNY S-95 Certificate of Fitness with 100 original questions on fire alarm supervision, devices, inspections, records and fire safety.";
const description =
  "Study for the FDNY S-95 Certificate of Fitness with 100 original questions on fire alarm supervision, devices, inspections, records and fire safety.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    "FDNY S-95 practice test, S95 Certificate of Fitness, NYC fire alarm supervision, S-95 exam",
  alternates: {
    canonical: `${siteUrl}/fdny-s95-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/fdny-s95-practice-test`,
    images: [{ url: shareImageUrl("fdnys95"), width: 1200, height: 630, alt: "FDNY S-95 practice questions" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("fdnys95")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest FDNY S-95 Practice Test",
      description,
      url: `${siteUrl}/fdny-s95-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("fdnys95", "USD"),
      featureList: ["100 original questions", "Four shorter 25-question tests", "Four topic sets", "Answer explanations"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does the FDNY S-95 certificate cover?",
          acceptedAnswer: { "@type": "Answer", text: "S-95 covers visual supervision of fire alarm systems without voice communication. It does not authorize testing or repairs." },
        },
        {
          "@type": "Question",
          name: "How long is the FDNY S-95 exam?",
          acceptedAnswer: { "@type": "Answer", text: "The official exam has 35 multiple-choice questions and a 53-minute time limit. Each question has one correct answer." },
        },
        {
          "@type": "Question",
          name: "What is the FDNY S-95 pass mark?",
          acceptedAnswer: { "@type": "Answer", text: "FDNY requires a score of at least 70%. Tigertest uses the same passing percentage for its shorter 25-question practice tests." },
        },
        {
          "@type": "Question",
          name: "How does this practice compare with the official exam?",
          acceptedAnswer: { "@type": "Answer", text: "Tigertest has 100 original questions across four untimed 25-question tests and four topic sets in English. These practices are shorter than the official 35-question exam. The topic mix is editorial because FDNY publishes no domain weights. These are not official FDNY questions." },
        },
        {
          "@type": "Question",
          name: "Can I start for free?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. Start with a topic set or the first practice test. Premium unlocks the remaining locked steps and full statistics." },
        },
        classFaqJsonLd("fdnys95"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "Supervision and Signals", weight: "6 of 25" },
  { name: "Devices and Alarm Response", weight: "8 of 25" },
  { name: "Inspections, Records and Impairments", weight: "7 of 25" },
  { name: "Extinguishers and Battery Safety", weight: "4 of 25" },
];

export default function FdnyS95LandingPage() {
  return (
    <div data-theme="fdnys95" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free FDNY S-95 Practice Test 2026
          </h1>
          <ExamLandingHero
            dashboardHref="/fdny-s95/dashboard"
            shortName="FDNY S-95"
            subtitle="Practice fire alarm supervision, devices, inspections and fire safety with 100 original questions. Free to start, no account needed."
            shots={{ mobile: "/landing/fdnys95-mobile.png", desktop: "/landing/fdnys95-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="fdnys95" />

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
                Each shorter, untimed practice test has 25 questions from the four topics below. The passing line is 70%.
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
                What Each FDNY S-95 Practice Test Covers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Each shorter 25-question practice test covers chapters from the October 2026 FDNY study guide. These counts are our editorial allocation; FDNY publishes no official topic weights.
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
                src={getTigerAsset("fdnys95", 1)}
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
            How to Study for the FDNY S-95 Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Know the S-95 scope</h3>
              <p>
                Read the FDNY study guide and separate visual supervision duties from work that requires another qualification.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Compare signals and devices</h3>
              <p>
                Study alarm, supervisory and trouble signals alongside the devices that initiate them.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Review inspection and record duties</h3>
              <p>
                Work through visual inspections, alarm logs and impairment procedures using the current FDNY material.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Revisit missed questions</h3>
              <p>
                Read each explanation, return to the relevant study-guide chapter and try the topic again before another practice test.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          FDNY S-95 Exam Questions
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What does the FDNY S-95 certificate cover?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              S-95 covers visual supervision of fire alarm systems without voice communication. It does not authorize testing or repairs.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How long is the FDNY S-95 exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              The official exam has 35 multiple-choice questions and a 53-minute time limit. Each question has one correct answer.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What is the FDNY S-95 pass mark?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              FDNY requires a score of at least 70%. Tigertest uses the same passing percentage for its shorter 25-question practice tests.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How does this practice compare with the official exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Tigertest has 100 original questions across four untimed 25-question tests and four topic sets in English. These practices are shorter than the official 35-question exam. The topic mix is editorial because FDNY publishes no domain weights. These are not official FDNY questions.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Can I start for free?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Yes. Start with a topic set or the first practice test. Premium unlocks the remaining locked steps and full statistics.
            </p>
          </div>
          <ExamClassFaq examId="fdnys95" />
        </div>
      </div>

      <ExamSampleQuestions examId="fdnys95" />

      <ExamRelatedTests examId="fdnys95" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Try Your First FDNY S-95 Practice Test</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start with Supervision and Signals or take a shorter mixed 25-question test.</p>
          <ExamLandingCTA dashboardHref="/fdny-s95/dashboard" />
        </div>
      </div>
    </div>
  );
}
