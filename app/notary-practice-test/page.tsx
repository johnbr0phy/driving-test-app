import "@/lib/banks/notary";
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
import { stateLandingPath, stateVariants } from "@/lib/stateLandings";

// Each notary state version has its own landing (lib/stateLandings.ts).
const statePractice = stateVariants("notary").map((exam) => ({
  name: exam.jurisdiction!.name,
  href: stateLandingPath(exam),
  body: `${exam.testCount * exam.questionsPerTest} questions written only from ${exam.jurisdiction!.name}'s own notary law, in ${exam.testCount} practice tests weighted like the state exam.`,
}));

const siteUrl = SITE_URL;

const title = "Free Notary Practice Test 2026 - Notary Public Exam";
const metaDescription =
  "Free notary public practice tests: 200 questions on acknowledgments, jurats, oaths, identifying signers, the journal and seal, and prohibited acts, explained.";
const description =
  "Free notary public practice tests with 200 questions on the notary law every state tests: acknowledgments, jurats, oaths and affirmations, identifying signers, the journal and seal, prohibited acts, fees, the commission and liability. Scenario questions with explanations.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    "notary practice test, notary public exam practice questions, notary exam prep 2026, California notary practice test, New York notary practice exam, notary test questions, free notary practice test, notary study guide",
  alternates: {
    canonical: `${siteUrl}/notary-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/notary-practice-test`,
    images: [{ url: shareImageUrl("notary"), width: 1200, height: 630, alt: "Tigertest free Notary practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("notary")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free Notary Practice Tests",
      description,
      url: `${siteUrl}/notary-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("notary"),
      featureList: [
        "200 notary practice questions",
        "4 practice tests on the notary duties every state tests",
        "5 training sets by topic",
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
          name: "Which states require a notary exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "About a dozen states test notary applicants, including California, New York, Louisiana, Nebraska, Ohio, Oregon, Utah, Montana, Maine, Hawaii and Colorado, and others require a course. The exam content is the general notary law in this bank plus your state's own rules on fees, terms, the journal and remote notarization.",
          },
        },
        {
          "@type": "Question",
          name: "Does this cover my state's exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "California and New York have their own versions here, each written only from that state's own notary law and official study booklet: choose your state on the dashboard. For every other state, this bank covers the principles every state tests and flags where states differ. Study it first, then read your state's notary handbook for its specific numbers. No question in the general bank states one state's rule as if it applied everywhere.",
          },
        },
        {
          "@type": "Question",
          name: "What is the hardest part of the notary exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Scenarios where a customer, boss or relative pressures you to skip a step: notarize without the signer present, backdate, fill in a certificate for someone else, or certify a birth certificate. The right answer is almost always to refuse, and the explanations here tell you why.",
          },
        },
        {
          "@type": "Question",
          name: "Can a notary give legal advice or choose the notarial act?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. A notary who is not an attorney may describe the acts available but may not recommend one, prepare or explain a document, or advise on immigration matters. The signer, or the document's drafter, decides which act is needed.",
          },
        },
        {
          "@type": "Question",
          name: "Is the Tigertest notary practice test free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Start for free with no account required: every training set and practice test is free except the final one of each, which is part of Tigertest Premium (one payment, no subscription). Create a free account if you want your progress saved across devices.",
          },
        },
      ],
    },
  ],
};

const contentAreas = [
  { name: "Notarial Acts & Certificates", weight: "28%" },
  { name: "Identification & Signers", weight: "20%" },
  { name: "Journal, Seal & Records", weight: "20%" },
  { name: "Ethics & Prohibited Acts", weight: "20%" },
  { name: "Commission & Liability", weight: "12%" },
];

export default function NotaryLandingPage() {
  return (
    <div data-theme="notary" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free Notary Practice Test 2026
          </h1>
          <ExamLandingHero
            dashboardHref="/notary/dashboard"
            shortName="Notary"
            subtitle="200 questions on the notary law every state's exam tests. Free to start, no account needed."
            shots={{ mobile: "/landing/notary-mobile.png", desktop: "/landing/notary-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="notary" />

      {/* State practice */}
      <div className="max-w-5xl mx-auto px-6 pt-8 md:pt-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-4">
          State Notary Exams: {statePractice.length} States
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 text-center max-w-2xl mx-auto mb-10">
          Taking the notary exam in one of these states? Practice with questions written from that state&apos;s own notary law. Progress is saved separately for each state.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {statePractice.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="block bg-gray-50 dark:bg-gray-950 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 hover:border-brand transition-colors"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-2">{s.name}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-3">{s.body}</p>
              <span className="text-brand-dark font-semibold">{s.name} notary practice test &rarr;</span>
            </a>
          ))}
        </div>
      </div>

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
                Five training sets, one per topic area, from Notarial Acts &amp; Certificates to Commission &amp; Liability. Master a topic, then take a test. Questions you miss come back until you have mastered them.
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
                Four 50-question tests written the way state notary exams ask: a signer walks in with a document and a problem, and you pick the one thing a notary may do.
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
                Built on the Law Every State Tests
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                California, New York, Louisiana, Nebraska, Ohio, Oregon, Utah, Montana, Colorado and other states test their notaries, and the core of every exam is the same: personal appearance, identification, the acts, the certificate, the journal and seal, and what a notary may never do. Each practice test follows this spread, and nothing states one state&apos;s number as universal.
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
                src={getTigerAsset("notary", 3)}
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
            How to Pass the Notary Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Know the difference between an acknowledgment and a jurat</h3>
              <p>
                An acknowledgment certifies the signer appeared, was identified and signed willingly, and the document can be signed beforehand. A jurat adds an oath and the signer must sign in front of you. Half the scenario questions turn on which one the certificate calls for and who gets to choose.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Personal appearance and identification are not negotiable</h3>
              <p>
                No phone, no video (outside remote online notarization), no notarizing for a boss or spouse who is not in the room. Learn which IDs count, what a credible witness is, and when to refuse: coercion, confusion, an incomplete document, a signer you cannot identify.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. The seal and journal are yours</h3>
              <p>
                Even if your employer paid for the seal, it is your property and no one else may use it. The journal records every act in order and stays under your control. Know what goes in an entry, what to do when the seal is lost, and what happens when the commission ends.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Then read your state&apos;s handbook for the numbers</h3>
              <p>
                Fees, commission term, bond amount, journal retention and remote notarization rules differ by state. This bank teaches the principles and marks the state-dependent parts. Clear 80 percent here, then learn your state&apos;s figures from the official handbook.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          Notary Exam Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Which states require a notary exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              About a dozen states test notary applicants, including California, New York, Louisiana, Nebraska, Ohio, Oregon, Utah, Montana, Maine, Hawaii and Colorado, and others require a course. The exam content is the general notary law in this bank plus your state&apos;s own rules on fees, terms, the journal and remote notarization.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Does this cover my state&apos;s exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              California and New York have their own versions here, each written only from that state&apos;s own notary law and official study booklet: choose your state on the dashboard. For every other state, this bank covers the principles every state tests and flags where states differ. Study it first, then read your state&apos;s notary handbook for its specific numbers. No question in the general bank states one state&apos;s rule as if it applied everywhere.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What is the hardest part of the notary exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Scenarios where a customer, boss or relative pressures you to skip a step: notarize without the signer present, backdate, fill in a certificate for someone else, or certify a birth certificate. The right answer is almost always to refuse, and the explanations here tell you why.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Can a notary give legal advice or choose the notarial act?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              No. A notary who is not an attorney may describe the acts available but may not recommend one, prepare or explain a document, or advise on immigration matters. The signer, or the document&apos;s drafter, decides which act is needed.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Is the Tigertest notary practice test free?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Yes. Start for free with no account required: every training set and practice test is free except the final one of each, which is part of Tigertest Premium (one payment, no subscription). Create a free account if you want your progress saved across devices.
            </p>
          </div>
        </div>
      </div>

      <ExamSampleQuestions examId="notary" />

      <ExamRelatedTests examId="notary" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Ready to Pass Your Notary Exam?</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 questions across every notary duty.</p>
          <ExamLandingCTA dashboardHref="/notary/dashboard" />
        </div>
      </div>
    </div>
  );
}
