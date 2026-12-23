import "@/lib/v2/banks/fmgadmin";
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
import { usPremiumPriceText } from "@/lib/pricing";
import { SampleQuestionsV2 } from "@/components/v2/SampleQuestionsV2";
import { examOffers } from "@/lib/examSeo";
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("fmgadmin");

const siteUrl = SITE_URL;

const title = `Free FortiManager Administrator Practice Test ${YEAR}`;
const metaDescription = "Prepare for Fortinet NSE 6 FortiManager Administrator with 200 original questions, six drills and two 40-question tests in 70 minutes. Free to start.";
const description = "Fortinet NSE 6 FortiManager 7.6 Administrator practice across the current outline. Two original 40-question tests in 70 minutes, with single-choice and tap-based matching items. Practice percentages are not official passing scores.";

const faqs = [
  {
    "q": "How many questions are on the FortiManager Administrator exam?",
    "a": "The current Fortinet NSE 6 FortiManager 7.6 Administrator exam has 30 to 40 questions in 70 minutes. It covers FortiManager 7.6.1 and FortiOS 7.6 and is available in English and Japanese. Each Tigertest practice test has 40 original questions in 70 minutes."
  },
  {
    "q": "What is the FortiManager Administrator passing score?",
    "a": "Fortinet reports pass or fail and does not publish a numeric passing cutoff. Tigertest reports percent correct, with all-or-nothing credit for each item. The default 70% goal is an editorial study target, not an official pass rule or prediction."
  },
  {
    "q": "What topics does FortiManager Administrator cover?",
    "a": "The current outline gives these ranges: Administration 15 to 25%, Device manager 20 to 30%, Policy and objects 25 to 35%, Advanced configuration 10 to 20%, and Troubleshooting 20 to 30%. Each practice test stays within all five ranges. Policy and objects is split into separate drills."
  },
  {
    "q": "Does this practice reproduce the real exam?",
    "a": "No. These are 200 original questions: two nonoverlapping 40-question tests and 120 additional drill-only items. The current NSE 6 track uses multiple choice and drag-and-drop. Each practice test uses 36 single-choice and four tap-based matching items, an editorial mix that represents matching concepts without reproducing the vendor interface or actual format mix. Only Test 2 stays outside the drills. Hands-on labs and official questions are not reproduced."
  },
  {
    "q": "Does passing this exam alone award NSE 6 certification?",
    "a": "The NSE 6 Secure Networking track also requires an active NSE 4 certification. This practice covers only the FortiManager Administrator exam. Check the current Fortinet certification requirements before planning your certification path."
  },
  {
    "q": "Is FortiManager Administrator practice free?",
    "a": `It is free to start, with no account needed. Administration, Device manager, Policy management and Practice Test 1 are free. Premium adds Objects and imports, Advanced configuration, Troubleshooting, Practice Test 2 and full stats for one payment with no subscription. US Premium costs ${usPremiumPriceText()}; local pricing may differ.`
  }
];

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    `FortiManager Administrator practice test, Fortinet NSE 6 FortiManager 7.6, FortiManager exam questions, FortiManager certification ${YEAR}`,
  alternates: {
    canonical: `${siteUrl}/fortimanager-administrator-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/fortimanager-administrator-practice-test`,
    images: [{ url: shareImageUrl("fmgadmin"), width: 1200, height: 630, alt: "Tigertest free FortiManager Administrator practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("fmgadmin")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free FortiManager Administrator Practice Tests",
      description,
      url: `${siteUrl}/fortimanager-administrator-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("fmgadmin"),
      featureList: [
        "200 original FortiManager Administrator practice questions",
        "2 original 40-question practice tests in 70 minutes",
        "6 domain drills and 8 dashboard steps",
        "Practice Test 2 held out of drills",
        "Feedback with explanations and saved progress",
      ],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        ...faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
        classFaqJsonLd("fmgadmin"),
      ],
    },
  ],
};

const contentAreas = [
  {
    "name": "Administration",
    "weight": "15-25%"
  },
  {
    "name": "Device manager",
    "weight": "20-30%"
  },
  {
    "name": "Policy and objects",
    "weight": "25-35%"
  },
  {
    "name": "Advanced configuration",
    "weight": "10-20%"
  },
  {
    "name": "Troubleshooting",
    "weight": "20-30%"
  }
];

export default function FortiManagerLandingPage() {
  return (
    <div data-theme="fmgadmin" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free FortiManager Administrator Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/fortimanager-administrator/dashboard"
            shortName="FortiManager Administrator"
            subtitle="200 original FortiManager questions, six topic drills and two practice tests. Free to start, no account needed."
            shots={{ mobile: "/landing/fmgadmin-mobile.png", desktop: "/landing/fmgadmin-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="fmgadmin" />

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
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">Six Domain Drills</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Administration, device manager, policy management, objects and imports, advanced configuration, and troubleshooting. Questions you miss return for more practice. The six drills use Test 1 plus 120 additional items; Test 2 stays separate.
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
                Two 40-question tests in 70 minutes each, at the upper end of the real 30 to 40 question range. Each has 36 single-choice and four tap-based matching items. Practice scores are percentages; Fortinet does not publish a numeric passing cutoff.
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
                The FortiManager Exam Topics
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                The current Fortinet outline gives five topic ranges. Each practice test uses 7 administration, 9 device manager, 10 policy and objects, 5 advanced configuration and 9 troubleshooting questions, within those ranges. Policy and objects is split into two drills. Study the product documentation and practise with FortiManager alongside these questions.
              </p>
              <div className="space-y-3">
                {contentAreas.map((area) => (
                  <div key={area.name} className="flex items-center justify-between gap-4 bg-white dark:bg-gray-900 rounded-lg px-4 py-3 border border-gray-200 dark:border-gray-800">
                    <span className="font-medium text-gray-900 dark:text-gray-50">{area.name}</span>
                    <span className="text-brand-dark font-semibold">{area.weight}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-shrink-0">
              <Image
                src={getTigerAsset("fmgadmin", 3)}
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
            How to Study for FortiManager Administrator
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Follow configuration changes through the system</h3>
              <p>
                Distinguish the device database, ADOM database and managed FortiGate configuration. Review each explanation to understand which operation changes which part of the system.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Practise device and policy workflows</h3>
              <p>
                Review registration, provisioning, policy import and installation. Connect interface mappings, installation targets and workspace locks to the task you are carrying out.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Investigate faults with the right evidence</h3>
              <p>
                Use the FortiManager 7.6.1 Administration Guide to review logs, revision history and diagnostic commands. Build hands-on experience with connectivity and installation issues; a practice question cannot replace a lab.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Review each domain, then try Test 2</h3>
              <p>
                Use the drills to revisit missed concepts, then try the separate questions in Test 2. Compare your practice percentages over time. The default 70% goal is an editorial study target and does not predict a certification outcome.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          FortiManager Administrator Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{f.q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.a}</p>
            </div>
          ))}
          <ExamClassFaq examId="fmgadmin" />
        </div>
      </div>

      <SampleQuestionsV2 examId="fmgadmin" />

      <ExamRelatedTests examId="fmgadmin" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your FortiManager Administrator Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 original questions across six domains.</p>
          <ExamLandingCTA dashboardHref="/fortimanager-administrator/dashboard" />
        </div>
      </div>
    </div>
  );
}
