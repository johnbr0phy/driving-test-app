import "@/lib/banks/cna";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { Metadata } from "next";
import Image from "next/image";
import { getTigerAsset } from "@/lib/tigerAssets";
import { Smartphone, Monitor } from "lucide-react";
import { ExamLandingHero, ExamLandingCTA } from "@/components/exam/ExamLandingHero";
import { ExamFacts } from "@/components/exam/ExamFacts";
import { ExamRelatedTests } from "@/components/exam/ExamRelatedTests";
import { ExamClassFaq, classFaqJsonLd } from "@/components/exam/ExamClassFaq";
import { ExamPriceFaq, priceFaqJsonLd } from "@/components/exam/ExamPriceFaq";
import { SITE_URL } from "@/lib/siteUrl";
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { examLandingAlternates, examOffers } from "@/lib/examSeo";

const siteUrl = SITE_URL;

const title = "Free CNA Practice Test 2027 - Nurse Aide Exam Prep";
const metaDescription =
  "Study NNAAP written exam topics with 200 CNA practice questions and explanations. The first two training sets and first practice test are free.";
const description =
  "Practice for the CNA written exam with 200 questions on daily living, basic nursing skills, restorative care, psychosocial needs, communication and client rights. Each answer includes an explanation.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    "CNA practice test, nurse aide practice test, CNA written exam questions, NNAAP practice test, certified nursing assistant exam prep, CNA test 2027, free CNA practice questions",
  alternates: {
    canonical: `${siteUrl}/cna-practice-test`,
    languages: examLandingAlternates("cna"),
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/cna-practice-test`,
    images: [{ url: shareImageUrl("cna"), width: 1200, height: 630, alt: "Tigertest free CNA practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("cna")],
    title,
    description: metaDescription,
  },
};

// One list for the visible FAQ and the FAQPage JSON-LD, so the two never drift.
const faqs = [
  {
    q: "How many questions are on the CNA written exam?",
    a: "The NNAAP written exam has 70 multiple-choice questions. Of those, 60 count toward your score and 10 are unscored. Check your state handbook for the exam provider, time limit and passing requirements.",
  },
  {
    q: "What topics does the CNA exam cover?",
    a: "Of the 60 scored NNAAP written questions, 38 cover physical care, 6 cover psychosocial care and 16 cover the role of the nurse aide.",
  },
  {
    q: "Does this cover the skills test?",
    a: "No. These questions prepare you for the written exam. The skills evaluation is a separate hands-on test. Check your state handbook for the tasks and scoring rules.",
  },
  {
    q: "Is the Tigertest CNA practice test free?",
    a: "The first two training sets (124 questions) and the first practice test are free without an account. A one-time Tigertest Premium payment unlocks the other two sets and three tests. There is no subscription.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free CNA Practice Tests",
      description,
      url: `${siteUrl}/cna-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("cna"),
      featureList: [
        "200 CNA practice questions",
        "4 practice tests of 50 questions each",
        "4 training sets by topic",
        "Instant feedback with explanations",
        "Auto-save progress",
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
        classFaqJsonLd("cna"),
        priceFaqJsonLd("cna"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "Activities of Daily Living", weight: "13 of 60" },
  { name: "Basic Nursing Skills", weight: "21 of 60" },
  { name: "Self-Care and Independence", weight: "4 of 60" },
  { name: "Emotional & Mental Health Needs", weight: "5 of 60" },
  { name: "Spiritual & Cultural Needs", weight: "1 of 60" },
  { name: "Communication", weight: "4 of 60" },
  { name: "Client Rights", weight: "5 of 60" },
  { name: "Legal & Ethical Behavior", weight: "3 of 60" },
  { name: "Member of the Health Care Team", weight: "4 of 60" },
];

export default function CnaLandingPage() {
  return (
    <div data-theme="cna" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free CNA Practice Test 2027
          </h1>
          <ExamLandingHero
            dashboardHref="/cna/dashboard"
            shortName="CNA"
            subtitle="200 CNA questions covering NNAAP written exam topics. Free to start, no account needed."
            shots={{ mobile: "/landing/cna-mobile.png", desktop: "/landing/cna-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="cna" />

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
                Start with Daily Living &amp; Restorative Skills, the first of four training sets. Review the explanations, then try a practice test. Questions you miss come back until you master them.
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
                Each of the four practice tests has 50 questions, including 19 on basic nursing skills.
                Read each resident scenario and choose the best action for the nurse aide.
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
                What the NNAAP Written Exam Covers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Credentia divides the 60 scored questions on the National Nurse Aide Assessment Program
                (NNAAP) written exam as shown below. Our 50-question practice tests use a different topic mix.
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
                src={getTigerAsset("cna", 3)}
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
            How to Pass the CNA Written Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Know your state&apos;s format</h3>
              <p>
                Check your state registry for the exam provider and candidate handbook. Credentia manages
                the NNAAP. If your state uses Headmaster or Prometric, follow that provider&apos;s instructions
                for your state.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Identify the safest action</h3>
              <p>
                In each scenario, look for the immediate risk to the resident. Consider what you can do
                within your role, how to protect the resident&apos;s dignity and what to report to the nurse.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Review the care plan</h3>
              <p>
                When you practice a bathing or repositioning scenario, check what help the resident needs.
                Follow the care plan and facility procedures. Ask the nurse if the instructions are unclear.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Drill your weak areas</h3>
              <p>
                Review the questions you missed and practice your weakest topic. Aim for 35 correct answers
                out of 50 on each practice test. Your state handbook explains how the official exam is scored.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          CNA Exam Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{f.q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.a}</p>
            </div>
          ))}
          <ExamClassFaq examId="cna" />
          <ExamPriceFaq examId="cna" />
        </div>
      </div>

      <ExamSampleQuestions examId="cna" />

      <ExamRelatedTests examId="cna" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Ready to Pass Your CNA Exam?</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start with the first two training sets and the first practice test for free. No account required.</p>
          <ExamLandingCTA dashboardHref="/cna/dashboard" />
        </div>
      </div>
    </div>
  );
}
