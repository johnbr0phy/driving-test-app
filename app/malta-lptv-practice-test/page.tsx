import "@/lib/banks/mtlptv";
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
import { formatPrice, premiumPriceFor } from "@/lib/pricing";
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { examOffers } from "@/lib/examSeo";
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("mtlptv");

const siteUrl = SITE_URL;

const title = `Free Malta LPTV Driver Practice Test ${YEAR}`;
const description =
  "Practise Malta LPTV driver knowledge with 200 original questions on vehicle operation, safety, current law, destinations and passenger service. Free to start.";

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "Malta LPTV practice test, light passenger transport vehicle driver knowledge, Malta Y plate driver assessment, LPTV customer care",
  alternates: {
    canonical: `${siteUrl}/malta-lptv-practice-test`,
  },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/malta-lptv-practice-test`,
    images: [{ url: shareImageUrl("mtlptv"), width: 1200, height: 630, alt: "Malta LPTV Driver practice questions" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("mtlptv")],
    title,
    description,
  },
};

const faq = [
  {
    "q": "Which Malta driver qualification does this cover?",
    "a": "This is knowledge practice for light passenger transport vehicle drivers under S.L. 65.33. It is separate from the ordinary Category B driving theory test and the taxi driver qualification. Questions use the law including the amendments effective July 29, 2026."
  },
  {
    "q": "What is the official assessment format?",
    "a": "Regulation 40 and the Third Schedule require a written or oral examination held by Transport Malta or an approved body. Current official sources do not establish a fixed question count, time limit or numeric pass mark. Our four 50-question multiple-choice blocks are a practice format."
  },
  {
    "q": "Is 70% the official pass mark?",
    "a": "No. The 70% target, or 35 correct out of 50, is a Tigertest study setting. The topic weights are editorial representative coverage of the statutory syllabus, not official examination percentages."
  },
  {
    "q": "What does this knowledge practice leave out?",
    "a": "It does not model an oral assessment, practical driving, live route navigation, language fluency or hands-on CPR and wheelchair training. English is the language of this practice bank; official examination-language choices must be confirmed with the provider."
  },
  {
    "q": "How much practice is free?",
    "a": `Start with a free topic set or the first practice test. Premium is a one-time ${formatPrice(premiumPriceFor("MT"))} purchase in Malta that unlocks the remaining locked steps and full statistics. Prices are localised for other countries.`
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Tigertest", url: siteUrl },
    {
      "@type": "WebApplication",
      name: "Tigertest Malta LPTV Driver Practice Test",
      description,
      url: `${siteUrl}/malta-lptv-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("mtlptv", "EUR"),
      featureList: ["200 original questions", "Four 50-question tests", "Four topic sets", "Answer explanations"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [...faq.map(({ q, a }) => ({
        "@type": "Question", name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })), classFaqJsonLd("mtlptv")],
    },
  ],
};

const contentAreas = [
  { name: "Vehicle characteristics and economy", weight: "20%" },
  { name: "Passenger and road safety", weight: "24%" },
  { name: "LPTV legislation and driver duties", weight: "28%" },
  { name: "Routes and destinations", weight: "16%" },
  { name: "Passenger service and digital skills", weight: "12%" },
];

export default function MaltaLptvLandingPage() {
  return (
    <div data-theme="mtlptv" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free Malta LPTV Driver Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/malta-lptv/dashboard"
            shortName="Malta LPTV Driver"
            subtitle="200 original knowledge questions for Malta LPTV drivers. Four 50-question practice tests. Free to start, no account needed."
            shots={{ mobile: "/landing/mtlptv-mobile.png", desktop: "/landing/mtlptv-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="mtlptv" />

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
                Each 50-question block mixes vehicle, safety, law, route and service topics. Use 35 correct as a study target, not an official pass rule.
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
                What Each Malta LPTV Driver Practice Test Covers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                These practice weights give representative coverage of the current statutory syllabus. They are editorial choices; Transport Malta does not publish these percentages as an official blueprint.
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
                src={getTigerAsset("mtlptv", 3)}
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
            How to Study for the Malta LPTV Driver Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Connect checks to vehicle behaviour</h3>
              <p>Link tyres, brakes, warning lights and economical driving to the conditions described. Review why each action or defect matters.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Separate the operator and driver duties</h3>
              <p>For a legal question, identify the responsible person and the event that triggers the duty. Study the current rules and their exceptions together.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Place destinations in context</h3>
              <p>Learn localities, ferry endpoints, landmarks and street relationships across Malta and Gozo. Use supervised practical work to develop live navigation skills.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Practise passenger communication</h3>
              <p>Discuss needs and service arrangements clearly. Use this bank for knowledge, alongside the required language, practical and hands-on training.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          Malta LPTV Driver Exam Questions
        </h2>
        <div className="space-y-8">
          {faq.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{a}</p>
            </div>
          ))}
          <ExamClassFaq examId="mtlptv" />
        </div>
      </div>

      <ExamSampleQuestions examId="mtlptv" />

      <ExamRelatedTests examId="mtlptv" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Try Your First Malta LPTV Driver Practice Test</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start with Vehicle Characteristics and Economy or take a mixed 50-question practice test.</p>
          <ExamLandingCTA dashboardHref="/malta-lptv/dashboard" />
        </div>
      </div>
    </div>
  );
}
