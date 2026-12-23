import "@/lib/banks/sgpgi";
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
import { formatPrice, premiumPriceFor } from "@/lib/pricing";
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { examOffers } from "@/lib/examSeo";
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("sgpgi");

const siteUrl = SITE_URL;
const SG_PRICE = formatPrice(premiumPriceFor("SG"));

const title = `Free Singapore PGI Practice Test ${YEAR} - Personal General Insurance`;
const metaDescription = "Practice Singapore PGI with 200 original questions across seven personal insurance topics, four 50-question tests and explanations. Free to start.";
const description = "Study Singapore Personal General Insurance with 200 original questions across SCI public outline areas. Four 50-question practice tests and four topic sets explain coverage, claims and exclusions using primary Singapore sources.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords: "Singapore PGI practice test, Personal General Insurance questions, SCI PGI exam, Singapore insurance exam, PGI study guide 2026",
  alternates: {
    canonical: `${siteUrl}/singapore-pgi-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/singapore-pgi-practice-test`,
    images: [{ url: shareImageUrl("sgpgi"), width: 1200, height: 630, alt: "Tigertest free Singapore PGI practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("sgpgi")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free Singapore PGI Practice Tests",
      description,
      url: `${siteUrl}/singapore-pgi-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("sgpgi", "SGD"),
      featureList: [
        "200 Singapore PGI practice questions",
        "4 practice tests across seven public outline areas",
        "4 training sets by topic",
        "Instant feedback with explanations",
        "Auto-save progress",
      ],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {"@type": "Question", "name": "What score passes the Singapore PGI exam?", "acceptedAnswer": {"@type": "Answer", "text": "SCI gives a passing grade of 70 percent for PGI. With 50 questions and one mark per correct answer, that is 35 correct answers. There is no negative marking. Tigertest uses the same 70 percent target."}},
        {"@type": "Question", "name": "How many questions and how much time does PGI allow?", "acceptedAnswer": {"@type": "Answer", "text": "The real PGI module has 50 multiple-choice questions in 75 minutes. SCI delivers it in English as a closed-book computer-screen exam. Tigertest provides four nonoverlapping 50-question practice tests without the official exam timer."}},
        {"@type": "Question", "name": "Which personal insurance topics does this practice cover?", "acceptedAnswer": {"@type": "Answer", "text": "The seven public SCI areas are private motor, personal property, personal accident, travel, personal liability, critical illness and hospital cash, and other personal insurance including domestic workers and golfers. The practice allocation is editorial because SCI publishes no domain weights."}},
        {"@type": "Question", "name": "Does passing PGI alone complete the personal insurance certificate?", "acceptedAnswer": {"@type": "Answer", "text": "SCI lists Basic Insurance Concepts and Principles (BCP) and Personal General Insurance (PGI) as separate modules for its Certificate in Personal General Insurance. This practice bank covers PGI topics; it does not cover the separate BCP module or issue a certificate."}},
        {"@type": "Question", "name": "How does Tigertest differ from the official study text?", "acceptedAnswer": {"@type": "Answer", "text": `Tigertest uses original questions mapped to the public outline and Singapore primary sources. The proprietary SCI eBook was not reproduced, and its current edition could not be independently confirmed. Named insurer policies illustrate specific contracts rather than universal cover. Practice is free to start; Premium adds more topic sets, tests and full stats for a one-time ${SG_PRICE} in Singapore.`}},
        classFaqJsonLd("sgpgi"),
      ],
    },
  ],
};

const contentAreas = [
  {
    "name": "Private Motor Insurance",
    "weight": "22%"
  },
  {
    "name": "Personal Property Insurance",
    "weight": "20%"
  },
  {
    "name": "Personal Accident Insurance",
    "weight": "10%"
  },
  {
    "name": "Travel Insurance",
    "weight": "16%"
  },
  {
    "name": "Personal Liability Insurance",
    "weight": "6%"
  },
  {
    "name": "Critical Illness and Hospital Cash",
    "weight": "10%"
  },
  {
    "name": "Domestic Worker and Golfer Insurance",
    "weight": "16%"
  }
];

export default function SingaporePgiLandingPage() {
  return (
    <div data-theme="sgpgi" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free Singapore PGI Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/singapore-pgi/dashboard"
            shortName="Singapore PGI"
            subtitle="200 original questions across personal insurance topics. Free to start, no account needed."
            shots={{ mobile: "/landing/sgpgi-mobile.png", desktop: "/landing/sgpgi-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="sgpgi" />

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
                Four training sets cover motor, property and liability, accident and travel, and health and specialist cover. Questions you miss return for another attempt.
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
                Four nonoverlapping 50-question tests use an editorial topic allocation and a 70 percent target. Each answer has an explanation. The practice tests are untimed; the real PGI exam allows 75 minutes.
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
                Practice Across SCI&apos;s Public Topics
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                These percentages describe each Tigertest practice test. SCI lists seven PGI subject areas without publishing their weights. Named policy examples retain their own conditions. Use the official SCI study text alongside this practice. Instructors can assign topic sets at{" "}
                <Link href="/teach" className="text-brand-dark hover:text-brand-darker underline">tigertest.io/teach</Link>
                {" "}and follow their class&apos;s progress.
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
                src={getTigerAsset("sgpgi", 3)}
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
            How to Study for Singapore PGI
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Separate the forms of cover</h3>
              <p>Compare liability, property indemnity and scheduled accident benefits. Identify whose loss a section covers and what event triggers payment.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Read the conditions with the benefit</h3>
              <p>Territory, insured locations, excesses and claim evidence can change an outcome. A named insurer example applies that contract; another product may have different terms.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Follow the public topic list</h3>
              <p>Use the SCI study text for your registered exam alongside these seven practice areas. Our topic percentages are a study allocation and do not predict the official paper.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Review missed questions</h3>
              <p>Read each explanation, revisit its topic set and then attempt another practice test. A practice score describes those questions and does not guarantee an exam result.</p>
            </div>

          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          Singapore PGI Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What score passes the Singapore PGI exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">SCI gives a passing grade of 70 percent for PGI. With 50 questions and one mark per correct answer, that is 35 correct answers. There is no negative marking. Tigertest uses the same 70 percent target.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How many questions and how much time does PGI allow?</h3>
            <p className="text-gray-600 dark:text-gray-300">The real PGI module has 50 multiple-choice questions in 75 minutes. SCI delivers it in English as a closed-book computer-screen exam. Tigertest provides four nonoverlapping 50-question practice tests without the official exam timer.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Which personal insurance topics does this practice cover?</h3>
            <p className="text-gray-600 dark:text-gray-300">The seven public SCI areas are private motor, personal property, personal accident, travel, personal liability, critical illness and hospital cash, and other personal insurance including domestic workers and golfers. The practice allocation is editorial because SCI publishes no domain weights.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Does passing PGI alone complete the personal insurance certificate?</h3>
            <p className="text-gray-600 dark:text-gray-300">SCI lists Basic Insurance Concepts and Principles (BCP) and Personal General Insurance (PGI) as separate modules for its Certificate in Personal General Insurance. This practice bank covers PGI topics; it does not cover the separate BCP module or issue a certificate.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How does Tigertest differ from the official study text?</h3>
            <p className="text-gray-600 dark:text-gray-300">Tigertest uses original questions mapped to the public outline and Singapore primary sources. The proprietary SCI eBook was not reproduced, and its current edition could not be independently confirmed. Named insurer policies illustrate specific contracts rather than universal cover. Practice is free to start; Premium adds more topic sets, tests and full stats for a one-time {SG_PRICE} in Singapore.</p>
          </div>
          <ExamClassFaq examId="sgpgi" />
        </div>
      </div>

      <ExamSampleQuestions examId="sgpgi" />

      <ExamRelatedTests examId="sgpgi" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your Singapore PGI Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 questions across seven personal insurance areas.</p>
          <ExamLandingCTA dashboardHref="/singapore-pgi/dashboard" />
        </div>
      </div>
    </div>
  );
}
