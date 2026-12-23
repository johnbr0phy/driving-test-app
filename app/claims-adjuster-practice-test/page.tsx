import "@/lib/banks/adjuster";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { Metadata } from "next";
import Image from "next/image";
import { getTigerAsset } from "@/lib/tigerAssets";
import { Smartphone, Monitor } from "lucide-react";
import { ExamLandingHero, ExamLandingCTA } from "@/components/exam/ExamLandingHero";
import { StateTheoryLinks } from "@/components/exam/StateTheoryLinks";
import { ExamFacts } from "@/components/exam/ExamFacts";
import { ExamRelatedTests } from "@/components/exam/ExamRelatedTests";
import { SITE_URL } from "@/lib/siteUrl";
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { examOffers } from "@/lib/examSeo";
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("adjuster");

const siteUrl = SITE_URL;
const title = `Free Claims Adjuster Practice Test ${YEAR} - All-Lines Adjuster License Exam`;
const description = "200 original claims adjuster exam questions on the all-lines core that state adjuster outlines share. Four 50-question practice tests, topic training and explanations. Free to start.";

export const metadata: Metadata = {
  title, description,
  keywords: "claims adjuster practice test, adjuster license exam, all lines adjuster exam questions, independent adjuster exam, insurance adjuster test, designated home state adjuster exam",
  alternates: { canonical: `${siteUrl}/claims-adjuster-practice-test` },
  openGraph: { title, description, url: `${siteUrl}/claims-adjuster-practice-test`, images: [{ url: shareImageUrl("adjuster"), width: 1200, height: 630, alt: "Tigertest claims adjuster practice test" }], siteName: "Tigertest", type: "website" },
  twitter: { card: "summary_large_image", title, description, images: [shareImageUrl("adjuster")] },
};

const faqs = [
  {
    "question": "Is there one national claims adjuster exam?",
    "answer": "No. Each state that licenses adjusters sets its own exam, usually through a testing company such as Pearson VUE. An adjuster whose home state issues no license can pass another state's exam and name that state the designated home state. This practice test covers the all-lines core those exams share, not one state's laws."
  },
  {
    "question": "How many questions are on a state adjuster exam, and what score passes?",
    "answer": "It depends on the state. Indiana's Independent Adjuster exam has 100 scored questions plus 5 unscored ones in 105 minutes, with a scaled score of 70 to pass. Georgia's Adjuster exam has 100 scored questions plus 5 unscored ones in 2 hours and needs 70% correct. North Carolina's runs 2 hours 15 minutes with a scaled 70. Tigertest practice tests have 50 questions with a 70% target."
  },
  {
    "question": "What does this adjuster practice test cover?",
    "answer": "Insurance terms and contract law, policy provisions, homeowners, dwelling, fire and flood policies, personal auto, commercial property, marine, crime and farm coverage, general and professional liability, commercial auto, workers' compensation, adjusting practice and claim reports, and the NAIC model rules on fair claims handling and adjuster licensing."
  },
  {
    "question": "Does it cover my state's insurance laws?",
    "answer": "No. State statutes, claim deadlines, license terms and fees differ, so this test leaves them out and uses the NAIC model laws that most states build on. Read your own state's content outline for its law section. Tigertest also has separate practice tests for the Texas All-Lines Adjuster and Florida 6-20 exams."
  },
  {
    "question": "What is free and what does Premium add?",
    "answer": "You can start without an account. The first two training sets and the first two practice tests are free. Premium adds the other two training sets and two more practice tests, and is a one-time purchase at the local price shown before checkout. Every question is original and has an explanation. Tigertest is not affiliated with any insurance department, the NAIC or Pearson VUE."
  }
];

const contentAreas = [
  { "name": "Insurance Terms & Concepts", "weight": "14%" },
  { "name": "Contract Law & Policy Provisions", "weight": "12%" },
  { "name": "Homeowners, Dwelling, Fire & Flood", "weight": "16%" },
  { "name": "Personal Auto", "weight": "8%" },
  { "name": "Commercial Property, Marine, Crime & Farm", "weight": "12%" },
  { "name": "General & Professional Liability", "weight": "10%" },
  { "name": "Commercial Auto & Workers' Compensation", "weight": "6%" },
  { "name": "Adjusting Losses & Claim Reports", "weight": "12%" },
  { "name": "Licensing & Fair Claims Regulation", "weight": "10%" }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebApplication", name: "Tigertest Claims Adjuster Practice", description, url: `${siteUrl}/claims-adjuster-practice-test`, applicationCategory: "EducationalApplication", operatingSystem: "Any", offers: examOffers("adjuster"), featureList: ["200 original questions", "Four 50-question practice tests", "Four training sets", "Saved progress and explanations"], publisher: { "@id": `${siteUrl}/#organization` } },
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Tigertest", url: siteUrl },
    { "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
  ],
};

export default function AdjusterLandingPage() {
  return (
    <div data-theme="adjuster" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free Claims Adjuster Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/adjuster/dashboard"
            shortName="Claims Adjuster"
            subtitle="200 original all-lines adjuster questions and four 50-question practice tests, every answer explained. Free to start, no account needed."
            shots={{ mobile: "/landing/adjuster-mobile.png", desktop: "/landing/adjuster-desktop.png" }}
          />
        </div>
      </div>

      <StateTheoryLinks family="adjuster" />
      <ExamFacts examId="adjuster" />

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
                Four topic sets cover insurance terms and policy provisions, homeowners and personal auto, commercial lines and workers&apos; comp, and adjusting practice with regulation. Progress is saved, and missed questions come back until you master them.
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
                Four 50-question practice tests share no questions and follow the topic mix of a state all-lines adjuster exam. Each question has four choices, one answer and an explanation. They are shorter than a real 100-question state exam.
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
                Built on State Adjuster Outlines
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                The topic mix follows the shared core of the Pearson VUE adjuster content outlines for Indiana, Georgia and North Carolina, read in November 2026. Each state&apos;s own law section is replaced by the NAIC model claims act, claims regulation and adjuster licensing guideline. Questions are original and written from the outlines, the model laws and the standard policy forms.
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
                src={getTigerAsset("adjuster", 3)}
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
            How to Study for the Adjuster Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Learn the vocabulary first</h3>
              <p>
                Terms and policy provisions are the largest share of most state outlines. Be able to tell hazard from peril, actual cash value from replacement cost, waiver from estoppel and subrogation from salvage before you move on.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Read the policy forms by section</h3>
              <p>
                For homeowners, personal auto, commercial property and general liability, know what each coverage part insures, who is an insured, the main exclusions and the duties after a loss. Most coverage questions turn on one of those four.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Work the loss settlement math</h3>
              <p>
                Practice coinsurance, pro rata sharing between two policies and the homeowners 80% rule until the steps are automatic. Write out the required amount of insurance first, then the fraction the insurer pays.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Add your own state&apos;s law</h3>
              <p>
                This test uses the NAIC model rules, which most states adapt. Before the exam, read the statute section of your own state&apos;s content outline for its claim deadlines, license terms and continuing education rules.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          Claims Adjuster Exam Frequently Asked Questions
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

      <ExamSampleQuestions examId="adjuster" />

      <ExamRelatedTests examId="adjuster" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your Adjuster Exam Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 original questions across nine all-lines topics.</p>
          <ExamLandingCTA dashboardHref="/adjuster/dashboard" />
        </div>
      </div>
    </div>
  );
}
