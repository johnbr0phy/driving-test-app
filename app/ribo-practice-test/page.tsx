import "@/lib/banks/caribo";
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
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("caribo");

const siteUrl = SITE_URL;
const title = `Free RIBO Level 1 Practice Test ${YEAR} - Ontario Insurance Broker Exam`;
const description = "200 original RIBO Level 1 questions on Ontario auto, home, commercial and travel insurance and broker regulation. Four 50-question tests, topic training and explanations. Free to start.";

export const metadata: Metadata = {
  title, description,
  keywords: "RIBO practice test, RIBO Level 1 exam, RIBO exam questions, Ontario insurance broker exam, RIBO licence, entry-level broker exam, OAP 1 practice questions",
  alternates: { canonical: `${siteUrl}/ribo-practice-test` },
  openGraph: { title, description, url: `${siteUrl}/ribo-practice-test`, images: [{ url: shareImageUrl("caribo"), width: 1200, height: 630, alt: "Tigertest RIBO Level 1 practice" }], siteName: "Tigertest", type: "website" },
  twitter: { card: "summary_large_image", title, description, images: [shareImageUrl("caribo")] },
};

const faqs = [
  {
    "question": "How many questions are on the RIBO Level 1 exam?",
    "answer": "RIBO states that the three-hour Level 1 Entry-Level Broker Exam has 100 multiple-choice questions: 25 on general insurance and industry knowledge, 25 on personal lines automobile, 25 on personal lines habitational, 20 on commercial lines and 5 on travel health. RIBO adds that 15 piloted questions do not count toward the grade. Tigertest practice tests have 50 questions in the same proportions."
  },
  {
    "question": "What is the pass mark for the RIBO Level 1 exam?",
    "answer": "RIBO says a passing grade requires at least 75%. Tigertest uses 75% on each practice test, which is 38 of 50. A practice result is study feedback and does not predict an official result."
  },
  {
    "question": "Does this practice cover the July 1, 2026 Ontario auto insurance changes?",
    "answer": "Yes. The automobile questions follow the OAP 1 wording in RIBO's Consolidated Examinee Resource as read on November 30, 2026: medical, rehabilitation and attendant care are the standard accident benefits, the other accident benefits are optional, and an insured may elect not to recover under Direct Compensation - Property Damage."
  },
  {
    "question": "What is included for free and with Premium?",
    "answer": "You can start without an account. The first two training sets and the first two practice tests are free; Premium adds the other two training sets and two tests. Progress is saved so you can return to an unfinished topic. Premium is a one-time purchase at the local price shown before checkout."
  },
  {
    "question": "Are these official RIBO exam questions?",
    "answer": "No. These are 200 original questions written from RIBO's Level 1 Competency Profile and Blueprint, the Ontario Automobile Policy, the Registered Insurance Brokers Act and its regulations, and Ontario insurance law. RIBO's retired sample questions were not used. Tigertest is independent and is not affiliated with or endorsed by the Registered Insurance Brokers of Ontario."
  }
];

const contentAreas = [
  {
    "name": "General Insurance and Industry Knowledge",
    "weight": "25%"
  },
  {
    "name": "Personal Lines Automobile",
    "weight": "25%"
  },
  {
    "name": "Personal Lines Habitational",
    "weight": "25%"
  },
  {
    "name": "Commercial Lines",
    "weight": "20%"
  },
  {
    "name": "Travel",
    "weight": "5%"
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebApplication", name: "Tigertest RIBO Level 1 Practice", description, url: `${siteUrl}/ribo-practice-test`, applicationCategory: "EducationalApplication", operatingSystem: "Any", offers: examOffers("caribo"), featureList: ["200 original questions", "Four 50-question practice tests", "Four training sets by content domain", "Saved progress and explanations"], publisher: { "@id": `${siteUrl}/#organization` } },
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Tigertest", url: siteUrl },
    { "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
  ],
};

export default function RiboLandingPage() {
  return (
    <div data-theme="caribo" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free RIBO Level 1 Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/ribo/dashboard"
            shortName="RIBO Level 1"
            subtitle="200 original questions on Ontario auto, home, commercial and travel insurance and the rules brokers work under. Free to start, no account needed."
            shots={{ mobile: "/landing/caribo-mobile.png", desktop: "/landing/caribo-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="caribo" />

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
                Four topic sets follow RIBO&apos;s content domains: general insurance and industry knowledge, personal lines automobile, personal lines habitational, and commercial lines with travel. Progress is saved and missed questions come back until you master them.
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
                Four 50-question tests with no repeated questions, mixed 13, 12, 12, 10 and 3 across the five domains like the real blueprint. Every question has four options, one answer and an explanation. The real exam is 100 questions in three hours; these are half-length.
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
                Built on RIBO&apos;s Level 1 Blueprint
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                RIBO&apos;s Level 1 Examination Blueprint, in force since January 1, 2025, weights five content domains. Questions are written from the Ontario Automobile Policy, the Registered Insurance Brokers Act and Regulation 991, the Insurance Act and RIBO guidance. Fees, fine amounts and insurer-specific limits are left out.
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
                src={getTigerAsset("caribo", 3)}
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
            How to Study for RIBO Level 1
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Read OAP 1 section by section</h3>
              <p>
                Know which sections are mandatory and which are optional, who and what each one covers, and the notice periods. Since July 1, 2026 only medical, rehabilitation and attendant care are standard accident benefits.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Work the arithmetic</h3>
              <p>
                Practise Direct Compensation and Collision settlements by percentage of fault, with each deductible applied in the same proportion, and co-insurance on property losses.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Learn the rules brokers work under</h3>
              <p>
                Review the Registered Insurance Brokers Act and Regulation 991: who must register, the code of conduct, trust money, disclosure, and what counts as misconduct.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Compare forms and coverages</h3>
              <p>
                Set home policy forms side by side, then claims-made against occurrence, and property against liability coverages. After each test, reread the explanations for the questions you missed.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          RIBO Level 1 Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{faq.question}</h3>
              <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      <ExamSampleQuestions examId="caribo" />

      <ExamRelatedTests examId="caribo" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your RIBO Level 1 Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 original questions across RIBO&apos;s five content domains.</p>
          <ExamLandingCTA dashboardHref="/ribo/dashboard" />
        </div>
      </div>
    </div>
  );
}
