import "@/lib/v2/banks/secplus";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { v2LandingAlternates } from "@/lib/v2/spanishLandings";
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
import { SampleQuestionsV2 } from "@/components/v2/SampleQuestionsV2";
import { examOffers } from "@/lib/examSeo";
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("secplus");

const siteUrl = SITE_URL;

const title = `Free CompTIA Security+ Practice Test ${YEAR} - SY0-701`;
const metaDescription =
  "Free CompTIA Security+ SY0-701 practice tests: 200 scenario questions on threats, architecture, security operations and program management, with explanations.";
const description =
  "Free CompTIA Security+ practice tests with 200 questions weighted to the SY0-701 objectives: general security concepts, threats, vulnerabilities and mitigations, security architecture, security operations, and security program management. Scenario questions with explanations.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    `CompTIA Security+ practice test, Security+ SY0-701 practice exam, Security plus practice questions, SY0-701 exam prep ${YEAR}, free Security+ practice test, CompTIA Security+ questions`,
  alternates: {
    languages: v2LandingAlternates("secplus"),
    canonical: `${siteUrl}/comptia-security-plus-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/comptia-security-plus-practice-test`,
    images: [{ url: shareImageUrl("secplus"), width: 1200, height: 630, alt: "Tigertest free Security+ practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("secplus")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free Security+ Practice Tests",
      description,
      url: `${siteUrl}/comptia-security-plus-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("secplus"),
      featureList: [
        "200 Security+ practice questions",
        "2 full 90-question practice tests in 90 minutes with flagging and review",
        "6 drills across all five SY0-701 domains",
        "Choose-two and choose-three, matching and ordering items",
        "Instant feedback with explanations",
        "Auto-save progress",
      ],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How many questions are on the Security+ exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Up to 90 questions in 90 minutes, mixing multiple choice, multiple response and performance-based items. The passing score is 750 on a scale of 100 to 900. That is the same on SY0-701 (V7) and on SY0-801 (V8), which launched on November 17, 2026.",
          },
        },
        {
          "@type": "Question",
          name: "Does this include performance-based questions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Partly. Alongside single-answer and choose-two or choose-three items, the practice tests include matching (a table) and ordering items that stand in for performance-based questions. Real PBQs are simulations of a firewall rule set, a log review or a network diagram, which are not modelled here, so pair this bank with hands-on practice.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need A+ or Network+ first?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CompTIA recommends Network+ and two years of IT administration experience with a security focus, but there is no prerequisite. Many candidates go straight to Security+.",
          },
        },
        {
          "@type": "Question",
          name: "Which version is this for?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SY0-701 (V7). Domain names and weights match the SY0-701 objectives. CompTIA launched SY0-801 (V8) on November 17, 2026 and recommends it; the English SY0-701 exam stays on offer until June 11, 2027 and translated versions until August 13, 2027. V8 reweights the five domains and adds AI-related risks, which this bank does not cover.",
          },
        },
        {
          "@type": "Question",
          name: "Is the Tigertest Security+ practice test free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is free to start, with no account required. Practice Test 1 and the first drills are free; the later drills and practice tests are part of Tigertest Premium, one payment with no subscription. Create a free account if you want your progress saved across devices.",
          },
        },
        classFaqJsonLd("secplus"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "General Security Concepts", weight: "12%" },
  { name: "Threats, Vulnerabilities & Mitigations", weight: "22%" },
  { name: "Security Architecture", weight: "18%" },
  { name: "Security Operations", weight: "28%" },
  { name: "Program Management & Oversight", weight: "20%" },
];

export default function SecplusLandingPage() {
  return (
    <div data-theme="secplus" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <LandingLanguageLink examId="secplus" lang="en" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free CompTIA Security+ Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            lang="en"
            dashboardHref="/comptia-security-plus/dashboard?lang=en"
            shortName="Security+"
            subtitle="200 Security+ questions weighted to the SY0-701 objectives. Free to start, no account needed."
            shots={{ mobile: "/landing/secplus-mobile.png", desktop: "/landing/secplus-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="secplus" />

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
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">Drills by Domain</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Six drills cover the five Security+ domains, with separate practice in system hardening and incident response. Questions you miss come back until you have mastered them.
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
                Two 90-question tests in 90 minutes with flagging and review, written the CompTIA way: an analyst, a log or a symptom, and the control or action that BEST fits. Practice Test 2 is held out of the drills, so it measures readiness.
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
                Built on the SY0-701 Objectives
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                CompTIA publishes the domain weighting for Security+, and SY0-701 shifted the emphasis toward operations and governance. Every practice test here draws questions in those proportions, so security operations and threats carry the most weight.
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
                src={getTigerAsset("secplus", 3)}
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
            How to Pass the CompTIA Security+
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Learn the objectives&apos; vocabulary</h3>
              <p>
                SY0-701 tests terms exactly as the objectives list them: honeytoken vs honeyfile, impossible travel, policy enforcement point, fail-closed, attestation, exposure factor. If a word in an option is in the objectives, know what it means and how it differs from its neighbors.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Think in order: identify, then the BEST control</h3>
              <p>
                Most scenarios describe an attack or a gap and ask for the BEST or FIRST response. Name the attack to yourself, then pick the control that addresses it directly. Options that are good practice but off-target are the distractors.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Do the math</h3>
              <p>
                Annualized loss expectancy is single loss expectancy times annualized rate of occurrence; RTO is how long you can be down, RPO is how much data you can lose. Expect a handful of these on exam day.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Drill your weak domain</h3>
              <p>
                Tigertest tracks your accuracy by domain. Security+ passes at 750 of 900, a scaled score that is not a fixed percent, so retake the drill you miss most until you clear 85 percent with room to spare, then expect a few performance-based items at the start of the real exam.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          CompTIA Security+ Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How many questions are on the Security+ exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Up to 90 questions in 90 minutes, mixing multiple choice, multiple response and performance-based items. The passing score is 750 on a scale of 100 to 900. That is the same on SY0-701 (V7) and on SY0-801 (V8), which launched on November 17, 2026.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Does this include performance-based questions?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Partly. Alongside single-answer and choose-two or choose-three items, the practice tests include matching (a table) and ordering items that stand in for performance-based questions. Real PBQs are simulations of a firewall rule set, a log review or a network diagram, which are not modelled here, so pair this bank with hands-on practice.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Do I need A+ or Network+ first?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              CompTIA recommends Network+ and two years of IT administration experience with a security focus, but there is no prerequisite. Many candidates go straight to Security+.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Which version is this for?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              SY0-701 (V7). Domain names and weights match the SY0-701 objectives. CompTIA launched SY0-801 (V8) on November 17, 2026 and recommends it; the English SY0-701 exam stays on offer until June 11, 2027 and translated versions until August 13, 2027. V8 reweights the five domains and adds AI-related risks, which this bank does not cover.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Is the Tigertest Security+ practice test free?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              It is free to start, with no account required. Practice Test 1 and the first drills are free; the later drills and practice tests are part of Tigertest Premium, one payment with no subscription. Create a free account if you want your progress saved across devices.
            </p>
          </div>
          <ExamClassFaq examId="secplus" />
        </div>
      </div>

      <SampleQuestionsV2 examId="secplus" />

      <ExamRelatedTests examId="secplus" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Ready to Pass Security+?</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 questions across all five domains.</p>
          <ExamLandingCTA lang="en" dashboardHref="/comptia-security-plus/dashboard?lang=en" />
        </div>
      </div>
    </div>
  );
}
