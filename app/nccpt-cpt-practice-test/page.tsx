import "@/lib/v2/banks/nccptcpt";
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

const YEAR = examYear("nccptcpt");

const siteUrl = SITE_URL;

const title = `Free NCCPT-CPT Practice Test ${YEAR}`;
const metaDescription = "Prepare for NCCPT-CPT with 200 original questions, six domain drills and two 100-question practice blocks. Free to start, with clear explanations.";
const description = "NCCPT Certified Personal Trainer practice across all six current outline domains. Two representative 100-question blocks in 86 minutes, scored as a percentage. Original questions, not official exam material.";

const faqs = [
  {
    "q": "How many questions are on the NCCPT-CPT exam?",
    "a": "The proctored certification exam has 140 multiple-choice items in 120 minutes: 125 scored items and 15 unscored pretest items. Each Tigertest practice test is a shorter, representative block of 100 scored questions in 86 minutes."
  },
  {
    "q": "What is the NCCPT-CPT passing score?",
    "a": "NCCPT uses scaled scoring. Its current Certification Exam Policies and Procedures Manual does not publish a numeric passing cutoff or a raw-percent conversion. Tigertest reports percent correct. The default 80% goal is an editorial study target, not an official passing rule or prediction."
  },
  {
    "q": "What topics does NCCPT-CPT cover?",
    "a": "The current outline assigns 25% to Applied Science, 8% to Nutrition, 12% to Intake and Ongoing Evaluation, 25% to Program Design and Implementation, 25% to Exercise Technique and Instruction, and 5% to Professional Practice and Responsibility. Each 100-question practice block follows these weights."
  },
  {
    "q": "Is NCCPT-CPT the same as the ISSA course final?",
    "a": "No. The NCCPT certification exam is proctored and closed book. The ISSA course final is open note, untimed and unproctored. These practice questions target NCCPT subject areas, not the separate course final."
  },
  {
    "q": "Does Tigertest reproduce the real assessment?",
    "a": "No. The 200 original questions form two nonoverlapping 100-question practice blocks. The 86-minute clock approximates the real exam's per-item pace, but there are no pretest items or official scaled scores. Coverage is representative, not exhaustive; use the NCCPT bibliography for the full curriculum. Test 2 stays outside the drills."
  },
  {
    "q": "Is NCCPT-CPT practice free?",
    "a": `It is free to start, with no account needed. Applied Science, Nutrition, Intake and Ongoing Evaluation, and Practice Test 1 are free. Premium adds the remaining three drills, Practice Test 2 and full stats for one payment with no subscription. US Premium costs ${usPremiumPriceText()}; local pricing may differ.`
  }
];

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    `NCCPT CPT practice test, NCCPT certified personal trainer exam, personal trainer practice questions, NCCPT certification ${YEAR}`,
  alternates: {
    canonical: `${siteUrl}/nccpt-cpt-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/nccpt-cpt-practice-test`,
    images: [{ url: shareImageUrl("nccptcpt"), width: 1200, height: 630, alt: "Tigertest free NCCPT-CPT practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("nccptcpt")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free NCCPT-CPT Practice Tests",
      description,
      url: `${siteUrl}/nccpt-cpt-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("nccptcpt"),
      featureList: [
        "200 original NCCPT-CPT practice questions",
        "2 representative 100-question practice blocks in 86 minutes",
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
        classFaqJsonLd("nccptcpt"),
      ],
    },
  ],
};

const contentAreas = [
  {
    "name": "Applied Science",
    "weight": "25%"
  },
  {
    "name": "Nutrition",
    "weight": "8%"
  },
  {
    "name": "Intake and Ongoing Evaluation",
    "weight": "12%"
  },
  {
    "name": "Program Design and Implementation",
    "weight": "25%"
  },
  {
    "name": "Exercise Technique and Instruction",
    "weight": "25%"
  },
  {
    "name": "Professional Practice and Responsibility",
    "weight": "5%"
  }
];

export default function NccptCptLandingPage() {
  return (
    <div data-theme="nccptcpt" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free NCCPT-CPT Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/nccpt-cpt/dashboard"
            shortName="NCCPT-CPT"
            subtitle="200 personal trainer questions across six NCCPT domains. Free to start, no account needed."
            shots={{ mobile: "/landing/nccptcpt-mobile.png", desktop: "/landing/nccptcpt-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="nccptcpt" />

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
                Applied science, nutrition, evaluation, program design, technique and professional responsibility. Questions you miss return for more practice. The six drills use Test 1 questions; Test 2 stays separate.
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
                Two representative 100-question blocks in 86 minutes each. The real exam has 125 scored and 15 unscored items in 120 minutes. Practice scores are percentages, with no official scaled-score conversion.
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
                The Six NCCPT Domains
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Each practice test follows the six domain weights in the current NCCPT outline and August 2026 manual. Questions cover selected principles and procedures from primary sources. This shorter bank does not exhaust the proprietary bibliography or replace hands-on instruction.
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
                src={getTigerAsset("nccptcpt", 3)}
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
            How to Study for NCCPT-CPT
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Connect science to movement</h3>
              <p>
                Connect muscle actions and movement planes to exercises. Work through the explanation after each answer, including why a tempting alternative does not fit.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Keep assessments consistent</h3>
              <p>
                Review screening, measurement setup and reassessment. Learn the procedure behind each measurement and the limits of what a trainer can conclude from it.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Apply programming principles</h3>
              <p>
                Study how training variables, progression and exercise instruction connect to a client goal. Keep medical diagnosis and individualized clinical nutrition outside a trainer&apos;s scope.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Review each domain, then try Test 2</h3>
              <p>
                Use the drills to revisit missed concepts, then try the separate questions in Test 2. Compare your practice percentages over time; they do not predict an official scaled score or certification outcome.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          NCCPT-CPT Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{f.q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.a}</p>
            </div>
          ))}
          <ExamClassFaq examId="nccptcpt" />
        </div>
      </div>

      <SampleQuestionsV2 examId="nccptcpt" />

      <ExamRelatedTests examId="nccptcpt" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your NCCPT-CPT Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 original questions across six domains.</p>
          <ExamLandingCTA dashboardHref="/nccpt-cpt/dashboard" />
        </div>
      </div>
    </div>
  );
}
