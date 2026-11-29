import "@/lib/banks/hkiiqe2";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { Metadata } from "next";
import Image from "next/image";
import { getTigerAsset } from "@/lib/tigerAssets";
import { Smartphone, Monitor } from "lucide-react";
import { ExamLandingHero, ExamLandingCTA } from "@/components/exam/ExamLandingHero";
import { ExamFacts } from "@/components/exam/ExamFacts";
import { ExamRelatedTests } from "@/components/exam/ExamRelatedTests";
import { SITE_URL } from "@/lib/siteUrl";
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { examOffers } from "@/lib/examSeo";
import { formatPrice, premiumPriceInCurrency } from "@/lib/pricing";

const siteUrl = SITE_URL;

const title = "Free IIQE Paper 2 Practice Test 2026 - General Insurance (Hong Kong)";
const metaDescription =
  "IIQE Paper 2 General Insurance practice: 200 original English questions, four untimed 50-question tests and four topic sets. Free to start.";
const description =
  "Original English practice for Hong Kong's IIQE Paper II, General Insurance: 200 questions covering insurance products, underwriting, claims and customer service. Four untimed 50-question practice tests follow the official chapter weights, with four topic training sets and explanations. Free to start, with more sets and tests available through Premium.";
const premiumPrice = formatPrice(premiumPriceInCurrency("HKD"));

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    "iiqe paper 2 practice test, iiqe paper ii mock exam, general insurance examination, hong kong insurance exam, iiqe general insurance questions, insurance intermediaries qualifying examination paper 2, vtc peak paper 2",
  alternates: {
    canonical: `${siteUrl}/iiqe-paper-2-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/iiqe-paper-2-practice-test`,
    images: [{ url: shareImageUrl("hkiiqe2"), width: 1200, height: 630, alt: "Tigertest free IIQE Paper 2 practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("hkiiqe2")],
    title,
    description: metaDescription,
  },
};

const faqs = [
  {
    q: "What is IIQE Paper 2?",
    a: "Paper II is the General Insurance paper of Hong Kong's Insurance Intermediaries Qualifying Examination. Candidates seeking to conduct general insurance intermediary business normally need Paper I and Paper II, unless exempted. The Insurance Authority appoints VTC as the examination body, with administration through the PEAK Exam Centre.",
  },
  {
    q: "How long is IIQE Paper 2 and what is the pass mark?",
    a: "The real Paper II has 50 multiple-choice questions in 75 minutes. The pass mark is 70%, and the paper is presented in English and Traditional Chinese. Results are reported as pass or fail.",
  },
  {
    q: "What does the General Insurance syllabus cover?",
    a: "The 2022 Study Notes organize Paper II into insurance products (46%), underwriting (34%), claims (10%) and customer service (10%). Product topics include motor, health, household, travel, property, engineering, liability and marine insurance. The published notes include a November 2023 corrigendum.",
  },
  {
    q: "How do these practice tests compare with the real paper?",
    a: "Each of our four tests has 50 questions: 23 on products, 17 on underwriting and policy wording, 5 on claims and 5 on customer service. Tests do not share questions with each other. Training sets revisit the same 200-question bank by topic. Practice is in English and untimed, with one answer from four options; it does not reproduce the real paper's combination-of-statements format.",
  },
  {
    q: "Are these official questions, and is the practice free?",
    a: `Every question is original practice, not an official examination question. Tigertest is independent of the Insurance Authority, VTC and PEAK Exam Centre. Training Sets 1 and 2 and Practice Tests 1 and 2 are free to start without an account. One Premium payment of ${premiumPrice} in Hong Kong unlocks Sets 3 and 4, Tests 3 and 4 and full stats. Local prices apply elsewhere.`,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free IIQE Paper 2 Practice Test",
      description,
      url: `${siteUrl}/iiqe-paper-2-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("hkiiqe2", "HKD"),
      featureList: [
        "200 original English IIQE Paper 2 practice questions",
        "4 untimed practice tests of 50 questions weighted by chapter",
        "4 topic training sets",
        "Instant feedback with explanations",
        "Auto-save progress",
      ],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const contentAreas = [
  { name: "1. Insurance Products", weight: "46%" },
  { name: "2. Underwriting", weight: "34%" },
  { name: "3. Claims", weight: "10%" },
  { name: "4. Customer Service", weight: "10%" },
];

export default function IiqePaper2LandingPage() {
  return (
    <div data-theme="hkiiqe2" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free IIQE Paper 2 Practice Test 2026
          </h1>
          <ExamLandingHero
            dashboardHref="/iiqe-paper-2/dashboard"
            shortName="IIQE Paper 2"
            subtitle="200 original questions for IIQE General Insurance. Four untimed 50-question tests. Free to start, no account needed."
            shots={{ mobile: "/landing/hkiiqe2-mobile.png", desktop: "/landing/hkiiqe2-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="hkiiqe2" />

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
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">Train One Topic Group at a Time</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Start with Motor, Health &amp; Personal Packages, then Property, Liability &amp; Marine, Underwriting &amp; Claims, and Policy Wording &amp; Customer Service. Questions you miss return for another try.
              </p>
            </div>
          </div>
          <div className="relative pt-8">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 rounded-full flex items-center justify-center shadow-sm">
              <Monitor className="w-7 h-7 text-gray-500 dark:text-gray-400" />
            </div>
            <div className="bg-gray-50 dark:bg-gray-950 rounded-2xl p-8 pt-12 text-center">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">Weighted Practice Tests</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Four untimed practice tests follow the official chapter percentages, each with 50 questions and a 70% pass line. No question appears in more than one test. Review the explanations to understand why each answer fits.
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
                Practice the Four Syllabus Areas
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                The real Paper II has 50 questions in 75 minutes with 70% to pass. Our tests follow the published chapter weights: 23 questions on products, 17 on underwriting and policy wording, 5 on claims and 5 on customer service. Splits within each chapter are chosen for this practice bank.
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
                src={getTigerAsset("hkiiqe2", 1)}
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
            How to Study for IIQE Paper 2
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Compare the product classes</h3>
              <p>
                Products account for 46% of the syllabus. Compare what each type of insurance covers, its common exclusions and the risks it is designed for. Keep motor, health, property, liability and marine concepts distinct.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Connect underwriting to policy terms</h3>
              <p>
                Underwriting accounts for 34%. Study the information needed to assess a risk, then connect that information to policy wording, exclusions, excesses and renewal decisions. Read the whole situation before deciding which term applies.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Follow a claim through its stages</h3>
              <p>
                Keep claims handling and customer service in your revision plan. Distinguish reporting a loss, assessing coverage, gathering evidence, explaining a decision and handling a complaint. Review missed questions in both areas.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Use practice alongside the syllabus</h3>
              <p>
                Use all four topic sets and revisit their explanations. Read the current official syllabus and Study Notes as part of your own preparation, including published corrections. Our tests are untimed; check the official handbook for examination arrangements.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          IIQE Paper 2 Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{f.q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.a}</p>
            </div>
          ))}
        </div>
      </div>

      <ExamSampleQuestions examId="hkiiqe2" />

      <ExamRelatedTests examId="hkiiqe2" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your IIQE Paper 2 Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. Practice general insurance products, underwriting, claims and customer service.</p>
          <ExamLandingCTA dashboardHref="/iiqe-paper-2/dashboard" />
        </div>
      </div>
    </div>
  );
}
