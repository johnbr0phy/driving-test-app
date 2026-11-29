import "@/lib/banks/nycfood";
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

const title = "Free NYC Food Protection Practice Test 2026";
const metaDescription =
  "NYC Food Protection practice: 200 questions on city food safety rules, hygiene, temperatures, sanitizing and pest control. Free to start, with explanations.";
const description =
  "Practice for the NYC Food Protection Certificate with 200 original questions, four topic sets and four untimed 50-question tests. Based on the NYC Health manual and current Article 81, with editorial topic weights and explanations for every question.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    "NYC food protection practice test, New York City food protection certificate, NYC food handlers practice, food protection exam questions, NYC Health Academy, Article 81, NYC food protection test 2026",
  alternates: {
    canonical: `${siteUrl}/nyc-food-protection-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/nyc-food-protection-practice-test`,
    images: [{ url: shareImageUrl("nycfood"), width: 1200, height: 630, alt: "Tigertest free NYC Food Protection practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("nycfood")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free NYC Food Protection Practice Tests",
      description,
      url: `${siteUrl}/nyc-food-protection-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("nycfood"),
      featureList: [
        "200 NYC Food Protection practice questions",
        "4 untimed practice tests of 50 questions",
        "4 training sets by topic",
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
          name: "What score do I need to pass the NYC Food Protection exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The NYC Health Food Protection examination requires 70% correct, which is 35 of its 50 questions. Tigertest uses the same percentage for its practice tests.",
          },
        },
        {
          "@type": "Question",
          name: "How many questions are on the NYC Food Protection exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The official exam has 50 multiple-choice questions and a one-hour time limit. Each Tigertest practice test also has 50 questions, but it is untimed. The 15 lessons in the online course are course units, not the number of exam questions.",
          },
        },
        {
          "@type": "Question",
          name: "What topics does NYC Food Protection cover?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The course covers foodborne hazards, personal hygiene, receiving and storage, time and temperature, cleaning and sanitizing, and facilities and pest control. Tigertest follows the NYC Health training manual and current NYC Health Code Article 81. Its topic percentages are an editorial study allocation, not official exam weights.",
          },
        },
        {
          "@type": "Question",
          name: "Does this practice site issue the NYC Food Protection Certificate?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. NYC Health issues the certificate after candidates complete its required course and pass its examination. Tigertest provides independent practice and does not replace the course or the official exam.",
          },
        },
        {
          "@type": "Question",
          name: "Is NYC Food Protection practice free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tigertest is free to start with no account needed. Premium is a one-time purchase that unlocks the remaining practice steps and full stats. These original practice questions are independent study material, not official NYC exam questions.",
          },
        },
        classFaqJsonLd("nycfood"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "Foodborne hazards", weight: "14%" },
  { name: "Personal hygiene", weight: "12%" },
  { name: "Receiving and storage", weight: "16%" },
  { name: "Time and temperature", weight: "24%" },
  { name: "Cleaning and sanitizing", weight: "20%" },
  { name: "Facilities and pest control", weight: "14%" },
];

export default function NycFoodLandingPage() {
  return (
    <div data-theme="nycfood" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free NYC Food Protection Practice Test 2026
          </h1>
          <ExamLandingHero
            dashboardHref="/nyc-food-protection/dashboard"
            shortName="NYC Food Protection"
            subtitle="200 original questions on NYC food protection rules. Free to start, no account needed."
            shots={{ mobile: "/landing/nycfood-mobile.png", desktop: "/landing/nycfood-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="nycfood" />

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
                Four topic sets, from Hazards and Personal Hygiene to Cleaning and Sanitizing. Train a topic, then take a test. Missed questions return for more practice, with explanations to help you understand the rule.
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
                Four untimed 50-question tests use a 70% pass line. Each test covers all six topics with a different set of questions. Read the explanation after each answer and review missed questions when you finish.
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
                Study NYC Food Protection Rules
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Study food safety from the NYC Health training manual and current Article 81. These percentages describe how Tigertest divides its practice questions; No official topic weights were found. Food protection instructors can assign practice through{" "}
                <Link href="/teach" className="text-brand-dark hover:text-brand-darker underline">tigertest.io/teach</Link>
                {" "}and follow class progress.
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
                src={getTigerAsset("nycfood", 1)}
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
            How to Study for NYC Food Protection
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Keep the NYC temperature rules together</h3>
              <p>
                Make a table for cooking, holding, cooling and reheating. Include the food, the temperature and any required time. Study the current NYC rules so that a value learned from another jurisdiction does not replace the city requirement.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Follow food from delivery to service</h3>
              <p>
                Walk through receiving, storage, preparation and service. At each stage, identify the source check, contamination risk and temperature control. Pay attention to raw foods, ready-to-eat foods and allergen cross-contact.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Separate cleaning from sanitizing</h3>
              <p>
                Learn the washing, rinsing and sanitizing sequence, then compare manual and machine methods. Connect pest prevention with routine inspections, exclusion, waste handling and the work of a licensed professional.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Review the rule behind each missed answer</h3>
              <p>
                Use the explanation to locate the relevant topic in the NYC Health manual or current code. Repeat your weaker topic sets and review missed questions. Complete the required NYC course and check the official examination instructions separately.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          NYC Food Protection Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What score do I need to pass the NYC Food Protection exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              The NYC Health Food Protection examination requires 70% correct, which is 35 of its 50 questions. Tigertest uses the same percentage for its practice tests.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How many questions are on the NYC Food Protection exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              The official exam has 50 multiple-choice questions and a one-hour time limit. Each Tigertest practice test also has 50 questions, but it is untimed. The 15 lessons in the online course are course units, not the number of exam questions.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What topics does NYC Food Protection cover?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              The course covers foodborne hazards, personal hygiene, receiving and storage, time and temperature, cleaning and sanitizing, and facilities and pest control. Tigertest follows the NYC Health training manual and current NYC Health Code Article 81. Its topic percentages are an editorial study allocation, not official exam weights.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Does this practice site issue the NYC Food Protection Certificate?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              No. NYC Health issues the certificate after candidates complete its required course and pass its examination. Tigertest provides independent practice and does not replace the course or the official exam.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Is NYC Food Protection practice free?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Tigertest is free to start with no account needed. Premium is a one-time purchase that unlocks the remaining practice steps and full stats. These original practice questions are independent study material, not official NYC exam questions.
            </p>
          </div>
          <ExamClassFaq examId="nycfood" />
        </div>
      </div>

      <ExamSampleQuestions examId="nycfood" />

      <ExamRelatedTests examId="nycfood" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start NYC Food Protection Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. Practice NYC food safety with 200 original questions.</p>
          <ExamLandingCTA dashboardHref="/nyc-food-protection/dashboard" />
        </div>
      </div>
    </div>
  );
}
