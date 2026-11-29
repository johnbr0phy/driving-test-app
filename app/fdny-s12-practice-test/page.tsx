import "@/lib/banks/fdnys12";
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

const title = "Free FDNY S-12 Practice Test 2026";
const metaDescription =
  "Study for the FDNY S-12 Certificate of Fitness with 200 original questions on sprinkler systems, water supplies, impairments, inspection and maintenance.";
const description =
  "Study for the FDNY S-12 Certificate of Fitness with 200 original questions on sprinkler systems, water supplies, impairments, inspection and maintenance.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    "FDNY S-12 practice test, S12 Certificate of Fitness, NYC citywide sprinkler systems, S-12 exam",
  alternates: {
    canonical: `${siteUrl}/fdny-s12-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/fdny-s12-practice-test`,
    images: [{ url: shareImageUrl("fdnys12"), width: 1200, height: 630, alt: "FDNY S-12 practice questions" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("fdnys12")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest FDNY S-12 Practice Test",
      description,
      url: `${siteUrl}/fdny-s12-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("fdnys12", "USD"),
      featureList: ["200 original questions", "Four 50-question tests", "Four topic sets", "Answer explanations"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does the FDNY S-12 certificate cover?",
          acceptedAnswer: { "@type": "Answer", text: "S-12 covers supervision of citywide sprinkler systems, including inspection, testing and maintenance duties. Work remains subject to additional trade licensing requirements. S-15 covers foam-water sprinkler systems." },
        },
        {
          "@type": "Question",
          name: "How long is the FDNY S-12 exam?",
          acceptedAnswer: { "@type": "Answer", text: "The official S-12 exam has 75 multiple-choice questions and allows approximately 135 minutes on a touchscreen computer." },
        },
        {
          "@type": "Question",
          name: "What is the FDNY S-12 pass mark?",
          acceptedAnswer: { "@type": "Answer", text: "FDNY requires a score of at least 70%. Tigertest uses the same passing percentage for its 50-question practice tests." },
        },
        {
          "@type": "Question",
          name: "How does this practice compare with the official exam?",
          acceptedAnswer: { "@type": "Answer", text: "Tigertest has 200 original questions across four untimed 50-question tests and four topic sets in English. These representative practice blocks are shorter than the official 75-question exam. The approximately 135-minute limit, reference materials and touchscreen examination environment are not reproduced. The topic mix is editorial, not official exam weights. These are not official FDNY questions." },
        },
        {
          "@type": "Question",
          name: "Can I start for free?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. Start with a topic set or the first practice test. Premium unlocks the remaining locked steps and full statistics." },
        },
        classFaqJsonLd("fdnys12"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "Responsibilities and Impairments", weight: "9 of 50 (18%)" },
  { name: "Systems and Sprinkler Heads", weight: "12 of 50 (24%)" },
  { name: "Water Supplies and Equipment", weight: "14 of 50 (28%)" },
  { name: "Inspection and Maintenance", weight: "15 of 50 (30%)" },
];

export default function FdnyS12LandingPage() {
  return (
    <div data-theme="fdnys12" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free FDNY S-12 Practice Test 2026
          </h1>
          <ExamLandingHero
            dashboardHref="/fdny-s12/dashboard"
            shortName="FDNY S-12"
            subtitle="Practice sprinkler systems, impairments, water supplies and maintenance with 200 original questions. Free to start, no account needed."
            shots={{ mobile: "/landing/fdnys12-mobile.png", desktop: "/landing/fdnys12-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="fdnys12" />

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
                Each untimed practice test has 50 questions from the four topics below. The passing line is 70%.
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
                What Each FDNY S-12 Practice Test Covers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Each 50-question practice test draws on S-12 material from chapters 1 through 16 of the FDNY guide, checked against current NYC Fire Code and rules. These counts are our editorial allocation, not official exam weights. S-15-only foam material is excluded.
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
                src={getTigerAsset("fdnys12", 1)}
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
            How to Study for the FDNY S-12 Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Know the S-12 scope</h3>
              <p>
                Read chapters 1 through 16 assigned to S-12 in the combined FDNY study guide. Check current Fire Code and FDNY rules alongside the guide, and separate S-15-only foam material.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Compare sprinkler systems</h3>
              <p>
                Study wet, dry, preaction and deluge systems, then connect each component to its purpose. Compare sprinkler head types, water supplies and alarm signals.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Review inspection and impairment duties</h3>
              <p>
                Review records, inspection tasks and impairment procedures. Distinguish what a certificate holder can do from work that requires additional qualifications.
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
          FDNY S-12 Exam Questions
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What does the FDNY S-12 certificate cover?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              S-12 covers supervision of citywide sprinkler systems, including inspection, testing and maintenance duties. Work remains subject to additional trade licensing requirements. S-15 covers foam-water sprinkler systems.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How long is the FDNY S-12 exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              The official S-12 exam has 75 multiple-choice questions and allows approximately 135 minutes on a touchscreen computer.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What is the FDNY S-12 pass mark?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              FDNY requires a score of at least 70%. Tigertest uses the same passing percentage for its 50-question practice tests.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How does this practice compare with the official exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Tigertest has 200 original questions across four untimed 50-question tests and four topic sets in English. These representative practice blocks are shorter than the official 75-question exam. The approximately 135-minute limit, reference materials and touchscreen examination environment are not reproduced. The topic mix is editorial, not official exam weights. These are not official FDNY questions.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Can I start for free?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Yes. Start with a topic set or the first practice test. Premium unlocks the remaining locked steps and full statistics.
            </p>
          </div>
          <ExamClassFaq examId="fdnys12" />
        </div>
      </div>

      <ExamSampleQuestions examId="fdnys12" />

      <ExamRelatedTests examId="fdnys12" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Try Your First FDNY S-12 Practice Test</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start with Responsibilities and Impairments or take a mixed 50-question test.</p>
          <ExamLandingCTA dashboardHref="/fdny-s12/dashboard" />
        </div>
      </div>
    </div>
  );
}
