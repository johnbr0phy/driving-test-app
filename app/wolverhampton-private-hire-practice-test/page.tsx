import "@/lib/banks/ukwolvph";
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
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("ukwolvph");

const siteUrl = SITE_URL;

const title = `Free Wolverhampton Private Hire Practice Test ${YEAR}`;
const metaDescription = "Study with 200 Wolverhampton private hire driver questions on licensing, safeguarding, disability, GDPR and road safety. Free to start.";
const description = "Four 50-question Wolverhampton private hire practice tests with explanations and four topic training sets. Editorial study coverage, not a replica of the council's 28-question assessment.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords: "Wolverhampton private hire practice test, Wolverhampton taxi knowledge test, PHV driver assessment, safeguarding, disability awareness, GDPR, plying for hire",
  alternates: { canonical: `${siteUrl}/wolverhampton-private-hire-practice-test` },
  openGraph: {
    title, description: metaDescription,
    url: `${siteUrl}/wolverhampton-private-hire-practice-test`,
    images: [{ url: shareImageUrl("ukwolvph"), width: 1200, height: 630, alt: "Tigertest Wolverhampton private hire practice" }],
    siteName: "Tigertest", type: "website", locale: "en_GB",
  },
  twitter: { card: "summary_large_image", images: [shareImageUrl("ukwolvph")], title, description: metaDescription },
};

const faqs = [
  {
    "question": "What is the Wolverhampton private hire assessment format?",
    "answer": "The council lists 28 multiple-choice questions in English and a 75% overall threshold, equivalent to 21 correct. Eight are key questions: three safeguarding, two plying for hire, two disability awareness and one GDPR. A 2021 council newsletter also required every key answer to be correct; the current page does not explicitly restate that rule. Confirm current assessment requirements with the council."
  },
  {
    "question": "Does Tigertest reproduce the real assessment?",
    "answer": "These are four 50-question practice tests with editorial topic weights and a 75% study target, requiring 38 correct. They do not reproduce the 28-question assessment or enforce an all-key automatic-fail rule. No current official written-test duration has been confirmed, so this practice does not claim an official time limit."
  },
  {
    "question": "What topics can I practise?",
    "answer": "The 200 original questions cover licensing and driver duties, bookings and plying for hire, safeguarding and personal safety, disability and customer care, GDPR and camera privacy, and road and passenger safety. The practice weights are editorial; the council has not published full topic percentages for the real assessment."
  },
  {
    "question": "Does this replace the course or English assessment?",
    "answer": "No. Wolverhampton requires its driver training and assessment process in English, including face-to-face English assessment and a possible interview. Tigertest provides written study practice only. It does not deliver the in-person course or spoken English assessment, and it does not cover the separate hackney carriage local-area navigation test."
  },
  {
    "question": "What is free and what does Premium add?",
    "answer": "Start without an account. The first two training sets contain 100 questions, and Practice Tests 1 and 2 are free. Premium opens the other 100 training questions, Practice Tests 3 and 4, full progress statistics and Super Amazing Mode. A practice result is not a licensing qualification."
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free Wolverhampton Private Hire Practice Test",
      description,
      url: `${siteUrl}/wolverhampton-private-hire-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("ukwolvph"),
      featureList: ["200 original practice questions", "4 topic training sets", "4 practice tests of 50 questions", "Explanations and saved progress"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Tigertest", url: siteUrl },
    {
      "@type": "FAQPage",
      mainEntity: [
        ...faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
        classFaqJsonLd("ukwolvph"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "Licensing & Driver Duties", weight: "20%" },
  { name: "Bookings & Plying for Hire", weight: "8%" },
  { name: "Safeguarding & Personal Safety", weight: "22%" },
  { name: "Disability & Customer Care", weight: "18%" },
  { name: "GDPR & Camera Privacy", weight: "8%" },
  { name: "Road & Passenger Safety", weight: "24%" },
];

export default function WolverhamptonPrivateHireLandingPage() {
  return (
    <div data-theme="ukwolvph" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free Wolverhampton Private Hire Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/wolverhampton-private-hire/dashboard"
            shortName="Wolverhampton Private Hire"
            subtitle="200 original questions on Wolverhampton private hire driver responsibilities. Free to start, no account needed."
            shots={{ mobile: "/landing/ukwolvph-mobile.png", desktop: "/landing/ukwolvph-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="ukwolvph" />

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
                Four topic sets cover licensing and bookings, safeguarding, disability with privacy, and road safety. Train by topic, then try a mixed test. Missed questions return for review.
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
                Four 50-question tests use a 75% practice target, requiring 38 correct. Every answer is explained. The real assessment has 28 questions; these study tests do not enforce an all-key automatic-fail rule.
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
                Study the Council&apos;s Driver Topics
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                The council lists safeguarding, disability awareness, customer care, licensing, GDPR and road safety among its training topics. The percentages below are Tigertest&apos;s practice weights, not official exam percentages. Use the explanations alongside the current council policy. Instructors can organise practice at{" "}
                <Link href="/teach" className="text-brand-dark hover:text-brand-darker underline">tigertest.io/teach</Link>
                {" "}and review their class&apos;s progress.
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
                src={getTigerAsset("ukwolvph", 3)}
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
            How to Study for Wolverhampton Private Hire
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Separate driver, vehicle and operator duties</h3>
              <p>
                Read each rule for the licence it applies to. Learn how an accepted booking, the operator and the licensed driver fit together, and distinguish private hire work from hackney carriage plying for hire.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Learn the safeguarding response</h3>
              <p>
                Practise recognising concerns and choosing the appropriate reporting route. Review why the timing of a report matters, and use the explanations to distinguish an immediate emergency from a concern needing referral.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Connect accessibility with practical service</h3>
              <p>
                Study disability assistance, assistance dogs, mobility aids and the boundaries of exemptions. Then review how privacy duties affect passenger information and any cameras fitted to the vehicle.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Review mistakes against official guidance</h3>
              <p>
                After each test, revisit the topic behind each missed answer. Check the council&apos;s current training and assessment requirements before attending. Written practice does not replace the course, spoken English assessment or the council&apos;s licensing decision.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          Wolverhampton Private Hire Questions
        </h2>
        <div className="space-y-8">
          {faqs.map(({ question, answer }) => (
            <div key={question}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{question}</h3>
              <p className="text-gray-600 dark:text-gray-300">{answer}</p>
            </div>
          ))}
          <ExamClassFaq examId="ukwolvph" />
        </div>
      </div>

      <ExamSampleQuestions examId="ukwolvph" />

      <ExamRelatedTests examId="ukwolvph" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your Wolverhampton Driver Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. Review 200 original questions across six driver topics.</p>
          <ExamLandingCTA dashboardHref="/wolverhampton-private-hire/dashboard" />
        </div>
      </div>
    </div>
  );
}
