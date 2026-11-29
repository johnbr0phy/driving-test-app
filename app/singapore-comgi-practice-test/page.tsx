import "@/lib/banks/sgcomgi";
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

const title = "Free Singapore ComGI Practice Test 2026 - Commercial General Insurance";
const metaDescription = "Practice Singapore ComGI with 200 original questions across nine commercial insurance categories, four 50-question tests and explanations. Free to start.";
const description = "Study Singapore Commercial General Insurance with 200 original questions across SCI public outline areas. Four 50-question practice tests and four topic sets explain coverage, claims and exclusions using regulator guidance, primary policy texts and named model clauses.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords: "Singapore ComGI practice test, Commercial General Insurance questions, SCI ComGI exam, Singapore insurance exam, ComGI study guide 2026",
  alternates: {
    canonical: `${siteUrl}/singapore-comgi-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/singapore-comgi-practice-test`,
    images: [{ url: shareImageUrl("sgcomgi"), width: 1200, height: 630, alt: "Tigertest free Singapore ComGI practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("sgcomgi")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free Singapore ComGI Practice Tests",
      description,
      url: `${siteUrl}/singapore-comgi-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("sgcomgi", "SGD"),
      featureList: [
        "200 Singapore ComGI practice questions",
        "4 practice tests across nine practice categories",
        "4 training sets by topic",
        "Instant feedback with explanations",
        "Auto-save progress",
      ],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {"@type": "Question", "name": "What score passes the Singapore ComGI exam?", "acceptedAnswer": {"@type": "Answer", "text": "SCI gives a passing grade of 70 percent for ComGI. With 50 questions and one mark per correct answer, that is 35 correct answers. There is no negative marking. Tigertest uses the same 70 percent target."}},
        {"@type": "Question", "name": "How many questions and how much time does ComGI allow?", "acceptedAnswer": {"@type": "Answer", "text": "The real ComGI module has 50 multiple-choice questions in 75 minutes. SCI delivers it in English as a closed-book computer-screen exam. Tigertest provides four nonoverlapping 50-question practice tests without the official exam timer."}},
        {"@type": "Question", "name": "Which commercial insurance topics does this practice cover?", "acceptedAnswer": {"@type": "Answer", "text": "The public SCI outline covers property, business interruption, two liability chapters, commercial motor, marine and aviation, construction, machinery and bonds, pecuniary insurance, foreign workers, and group accident and travel. Our nine practice categories combine the liability chapters and use editorial weights."}},
        {"@type": "Question", "name": "Does passing ComGI alone complete the commercial insurance certificate?", "acceptedAnswer": {"@type": "Answer", "text": "SCI lists Basic Insurance Concepts and Principles (BCP) and Commercial General Insurance (ComGI) as separate modules for its Certificate in Commercial General Insurance. This practice bank covers ComGI topics; it does not cover the separate BCP module or issue a certificate."}},
        {"@type": "Question", "name": "How does Tigertest differ from the official study text?", "acceptedAnswer": {"@type": "Answer", "text": "Tigertest uses original questions mapped to the public outline and Singapore primary sources. The proprietary SCI eBook was not reproduced, and its current edition could not be independently confirmed. Named insurer policies illustrate specific contracts rather than universal cover. Practice is free to start; Premium adds more topic sets, tests and full stats for a one-time S$12.99 in Singapore."}},
        classFaqJsonLd("sgcomgi"),
      ],
    },
  ],
};

const contentAreas = [
  {
    "name": "Property Insurance",
    "weight": "12%"
  },
  {
    "name": "Business Interruption",
    "weight": "12%"
  },
  {
    "name": "Liability and Contingency",
    "weight": "24%"
  },
  {
    "name": "Commercial Motor",
    "weight": "10%"
  },
  {
    "name": "Marine and Aviation",
    "weight": "10%"
  },
  {
    "name": "Construction, Machinery and Bonds",
    "weight": "8%"
  },
  {
    "name": "Pecuniary Insurance",
    "weight": "8%"
  },
  {
    "name": "Foreign Worker Insurance",
    "weight": "8%"
  },
  {
    "name": "Group PA and Corporate Travel",
    "weight": "8%"
  }
];

export default function SingaporeComgiLandingPage() {
  return (
    <div data-theme="sgcomgi" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free Singapore ComGI Practice Test 2026
          </h1>
          <ExamLandingHero
            dashboardHref="/singapore-comgi/dashboard"
            shortName="Singapore ComGI"
            subtitle="200 original questions across commercial insurance topics. Free to start, no account needed."
            shots={{ mobile: "/landing/sgcomgi-mobile.png", desktop: "/landing/sgcomgi-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="sgcomgi" />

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
                Four training sets cover property and interruption, liability, motor and engineering risks, and pecuniary and employee cover. Questions you miss return for another attempt.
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
                Four nonoverlapping 50-question tests use an editorial topic allocation and a 70 percent target. Each answer has an explanation. The practice tests are untimed; the real ComGI exam allows 75 minutes.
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
                These percentages describe each Tigertest practice test. SCI lists ten ComGI chapter groups without publishing their weights. Our nine practice categories combine the two liability chapters. Named policy examples retain their own conditions. Use the official SCI study text alongside this practice. Instructors can assign topic sets at{" "}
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
                src={getTigerAsset("sgcomgi", 1)}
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
            How to Study for Singapore ComGI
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
              <p>Use the SCI study text for your registered exam alongside these nine practice categories. Our topic percentages are a study allocation and do not predict the official paper.</p>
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
          Singapore ComGI Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What score passes the Singapore ComGI exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">SCI gives a passing grade of 70 percent for ComGI. With 50 questions and one mark per correct answer, that is 35 correct answers. There is no negative marking. Tigertest uses the same 70 percent target.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How many questions and how much time does ComGI allow?</h3>
            <p className="text-gray-600 dark:text-gray-300">The real ComGI module has 50 multiple-choice questions in 75 minutes. SCI delivers it in English as a closed-book computer-screen exam. Tigertest provides four nonoverlapping 50-question practice tests without the official exam timer.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Which commercial insurance topics does this practice cover?</h3>
            <p className="text-gray-600 dark:text-gray-300">The public SCI outline covers property, business interruption, two liability chapters, commercial motor, marine and aviation, construction, machinery and bonds, pecuniary insurance, foreign workers, and group accident and travel. Our nine practice categories combine the liability chapters and use editorial weights.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Does passing ComGI alone complete the commercial insurance certificate?</h3>
            <p className="text-gray-600 dark:text-gray-300">SCI lists Basic Insurance Concepts and Principles (BCP) and Commercial General Insurance (ComGI) as separate modules for its Certificate in Commercial General Insurance. This practice bank covers ComGI topics; it does not cover the separate BCP module or issue a certificate.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How does Tigertest differ from the official study text?</h3>
            <p className="text-gray-600 dark:text-gray-300">Tigertest uses original questions mapped to the public outline and Singapore primary sources. The proprietary SCI eBook was not reproduced, and its current edition could not be independently confirmed. Named insurer policies illustrate specific contracts rather than universal cover. Practice is free to start; Premium adds more topic sets, tests and full stats for a one-time S$12.99 in Singapore.</p>
          </div>
          <ExamClassFaq examId="sgcomgi" />
        </div>
      </div>

      <ExamSampleQuestions examId="sgcomgi" />

      <ExamRelatedTests examId="sgcomgi" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your Singapore ComGI Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 questions across seven personal insurance areas.</p>
          <ExamLandingCTA dashboardHref="/singapore-comgi/dashboard" />
        </div>
      </div>
    </div>
  );
}
