import "@/lib/banks/fdnyf03";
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
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("fdnyf03");

const siteUrl = SITE_URL;

const title = `Free FDNY F-03 Practice Test ${YEAR}`;
const metaDescription =
  "Study for the FDNY F-03 Certificate of Fitness with 200 original questions on assembly safety, egress, theatre precautions, temporary events and fire protection.";
const description =
  "Study for the FDNY F-03 Certificate of Fitness with 200 original questions on assembly safety, egress, theatre precautions, temporary events and fire protection.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    "FDNY F-03 practice test, F03 Certificate of Fitness, NYC indoor place of assembly safety, F-03 exam",
  alternates: {
    canonical: `${siteUrl}/fdny-f03-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/fdny-f03-practice-test`,
    images: [{ url: shareImageUrl("fdnyf03"), width: 1200, height: 630, alt: "FDNY F-03 practice questions" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("fdnyf03")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest FDNY F-03 Practice Test",
      description,
      url: `${siteUrl}/fdny-f03-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("fdnyf03", "USD"),
      featureList: ["200 original questions", "Four 50-question tests", "Four topic sets", "Answer explanations"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does the FDNY F-03 certificate cover?",
          acceptedAnswer: { "@type": "Answer", text: "F-03 covers indoor place of assembly safety at designated premises, including theatre precautions and temporary assembly events. F-04 is a separate citywide credential." },
        },
        {
          "@type": "Question",
          name: "How long is the FDNY F-03 exam?",
          acceptedAnswer: { "@type": "Answer", text: "The official exam has 25 multiple-choice questions and a 38-minute time limit. Each question has one correct answer." },
        },
        {
          "@type": "Question",
          name: "What is the FDNY F-03 pass mark?",
          acceptedAnswer: { "@type": "Answer", text: "FDNY requires a score of at least 70%. Tigertest uses the same passing percentage for its 50-question practice tests." },
        },
        {
          "@type": "Question",
          name: "How does this practice compare with the official exam?",
          acceptedAnswer: { "@type": "Answer", text: "Tigertest has 200 original questions across four untimed 50-question tests and four topic sets in English. These extended practice tests are twice the official 25-question exam length; the 38-minute limit and touchscreen examination environment are not reproduced. The topic mix is editorial because FDNY publishes no domain weights. These are not official FDNY questions." },
        },
        {
          "@type": "Question",
          name: "Can I start for free?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. Start with a topic set or the first practice test. Premium unlocks the remaining locked steps and full statistics." },
        },
        classFaqJsonLd("fdnyf03"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "Assembly Safety and Egress", weight: "14 of 50" },
  { name: "Theatre Fire Precautions", weight: "10 of 50" },
  { name: "Temporary Assembly Events", weight: "11 of 50" },
  { name: "Fire Protection and Emergencies", weight: "15 of 50" },
];

export default function FdnyF03LandingPage() {
  return (
    <div data-theme="fdnyf03" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free FDNY F-03 Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/fdny-f03/dashboard"
            shortName="FDNY F-03"
            subtitle="Practice assembly safety, egress, theatre precautions and fire protection with 200 original questions. Free to start, no account needed."
            shots={{ mobile: "/landing/fdnyf03-mobile.png", desktop: "/landing/fdnyf03-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="fdnyf03" />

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
                What Each FDNY F-03 Practice Test Covers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Each 50-question practice test covers chapters from the FDNY study guide updated in January 2026. These counts are our editorial allocation; FDNY publishes no official topic weights.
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
                src={getTigerAsset("fdnyf03", 3)}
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
            How to Study for the FDNY F-03 Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Know the F-03 scope</h3>
              <p>
                Read the entire F-03 study guide, including theatre precautions and temporary events at the designated premises. Check the current Fire Code and FDNY rules alongside it.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Review assembly safety and egress</h3>
              <p>
                Study occupant limits, approved seating, clear exits and emergency procedures. Pay attention to when a rule applies to a particular type of event.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Work through event and emergency duties</h3>
              <p>
                Compare theatre inspections, temporary seating and outdoor event precautions. Review how to report a fire, assist evacuation and recognize fire protection equipment.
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
          FDNY F-03 Exam Questions
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What does the FDNY F-03 certificate cover?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              F-03 covers indoor place of assembly safety at designated premises, including theatre precautions and temporary assembly events. F-04 is a separate citywide credential.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How long is the FDNY F-03 exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              The official exam has 25 multiple-choice questions and a 38-minute time limit. Each question has one correct answer.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What is the FDNY F-03 pass mark?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              FDNY requires a score of at least 70%. Tigertest uses the same passing percentage for its 50-question practice tests.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How does this practice compare with the official exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Tigertest has 200 original questions across four untimed 50-question tests and four topic sets in English. These extended practice tests are twice the official 25-question exam length; the 38-minute limit and touchscreen examination environment are not reproduced. The topic mix is editorial because FDNY publishes no domain weights. These are not official FDNY questions.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Can I start for free?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Yes. Start with a topic set or the first practice test. Premium unlocks the remaining locked steps and full statistics.
            </p>
          </div>
          <ExamClassFaq examId="fdnyf03" />
        </div>
      </div>

      <ExamSampleQuestions examId="fdnyf03" />

      <ExamRelatedTests examId="fdnyf03" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Try Your First FDNY F-03 Practice Test</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start with Assembly Safety and Egress or take a mixed 50-question test.</p>
          <ExamLandingCTA dashboardHref="/fdny-f03/dashboard" />
        </div>
      </div>
    </div>
  );
}
