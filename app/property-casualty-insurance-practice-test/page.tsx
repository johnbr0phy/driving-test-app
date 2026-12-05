import "@/lib/banks/pnc";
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
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { examOffers } from "@/lib/examSeo";

const siteUrl = SITE_URL;

const statePractice = [
  {
    name: "Texas",
    href: "/property-casualty-insurance-practice-test/texas",
    body: "213 source-checked questions on the Pearson VUE Texas outline, in four shorter tests and a 130-question full-length exam (100 general, 30 Texas), including TWIA, the FAIR Plan and PIP.",
  },
  {
    name: "Florida",
    href: "/property-casualty-insurance-practice-test/florida",
    body: "249 questions on the 2-20 general lines outline, in five shorter tests and a 150-question full-length exam: general knowledge plus Florida law, PIP, hurricane rules and Citizens.",
  },
  {
    name: "California",
    href: "/property-casualty-insurance-practice-test/california",
    body: "150 questions like CDI's combined property and casualty exam, with Prop 103, the earthquake offer, wildfire rules and the FAIR Plan.",
  },
  // state variants batch 2 (generated)
  {
    name: "New York",
    href: "/property-casualty-insurance-practice-test/new-york",
    body: "150 questions like PSI's Series 17-56 exam, with New York no-fault, UM/SUM, Regulation 79, 3425/3426 cancellation rules, workers' comp, DBL and excess lines.",
  },
  {
    name: "Pennsylvania",
    href: "/property-casualty-insurance-practice-test/pennsylvania",
    body: "150 questions like PSI's Series 16-06 exam, with Pennsylvania tort election, first-party benefits, UM/UIM stacking, cancellation rules, workers' comp and the FAIR Plan.",
  },
  {
    name: "Illinois",
    href: "/property-casualty-insurance-practice-test/illinois",
    body: "Both Illinois lines, Property and Casualty, in one 150-question test: 90 general and 60 Illinois questions on cancellation and nonrenewal, the FAIR Plan, UM/UIM and licensing.",
  },
  {
    name: "Ohio",
    href: "/property-casualty-insurance-practice-test/ohio",
    body: "150 questions like PSI's combined property and casualty exam (Series 11-36), including Ohio's valued policy law, mine subsidence, UM/UIM, auto cancellation and the state workers' comp fund.",
  },
  {
    name: "Georgia",
    href: "/property-casualty-insurance-practice-test/georgia",
    body: "125 questions like Pearson VUE's Georgia property and casualty combo exam: 100 general and 25 Georgia questions, including UM options and the 2025 DUI rule.",
  },
  {
    name: "North Carolina",
    href: "/property-casualty-insurance-practice-test/north-carolina",
    body: "Both North Carolina exams in one 110-question test: Property Agent and Casualty Agent, with 28 North Carolina questions on the Rate Bureau, coastal and FAIR plans, required UM/UIM and workers' comp.",
  },
  {
    name: "Michigan",
    href: "/property-casualty-insurance-practice-test/michigan",
    body: "150 questions like PSI's combined property and casualty exam (16-81), including the 2019 no-fault reform (PIP choices, $3,000 mini-tort), the Essential Insurance Act and workers' comp.",
  },
  {
    name: "New Jersey",
    href: "/property-casualty-insurance-practice-test/new-jersey",
    body: "Both New Jersey producer exams, Property and Casualty, in one 150-question test: 88 general and 62 New Jersey questions, from tort options, PIP and SAIP to the FAIR Plan and workers' comp.",
  },
  {
    name: "Virginia",
    href: "/property-casualty-insurance-practice-test/virginia",
    body: "135 questions like Prometric's Series 11-03 exam: general topics with Virginia licensing, homeowners, auto UM and cancellation, and workers' comp law.",
  },
  {
    name: "Washington",
    href: "/property-casualty-insurance-practice-test/washington",
    body: "150 questions like PSI's property and casualty combo exam: 105 general and 45 Washington questions, including UIM and the 60-day cancellation notice.",
  },
  // end batch 2
];

const title = "Free Property & Casualty Insurance Practice Test 2026";
const metaDescription =
  "Free property and casualty insurance practice tests: 200 questions on the general portion of the license exam, from homeowners and auto to commercial lines.";
const description =
  "Free property and casualty insurance license practice tests with 200 questions on the general portion every state tests: insurance basics and underwriting, policy provisions, dwelling and homeowners forms, the Personal Auto Policy, commercial property and the BOP, general liability and workers compensation, flood and surety. Worked arithmetic on every coinsurance and split-limit item.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    "property and casualty insurance practice test, P&C license exam prep, property casualty practice questions, insurance producer exam 2026, homeowners insurance exam questions, personal auto policy practice test, free P&C practice exam",
  alternates: {
    canonical: `${siteUrl}/property-casualty-insurance-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/property-casualty-insurance-practice-test`,
    images: [{ url: shareImageUrl("pnc"), width: 1200, height: 630, alt: "Tigertest free property and casualty insurance practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("pnc")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free Property & Casualty Insurance Practice Tests",
      description,
      url: `${siteUrl}/property-casualty-insurance-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("pnc"),
      featureList: [
        "200 property and casualty practice questions",
        "4 practice tests weighted to the general portion of the P&C exam",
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
          name: "How many questions are on the property and casualty insurance exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A combined property and casualty producer exam typically has 100 to 150 scored questions with 2 to 3 hours to finish, delivered through Pearson VUE, PSI or Prometric depending on the state. Most states pass at 70 percent. The exam has a general portion and a state portion, and each state sets the exact count and time.",
          },
        },
        {
          "@type": "Question",
          name: "Does this cover my state's exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shorter mixed tests and a full-length exam cover national topics and state law in these states: California, Florida, Georgia, Illinois, Michigan, New Jersey, New York, North Carolina, Ohio, Pennsylvania, Texas, Virginia and Washington. For other states, the 200-question bank covers the general portion shared by every state's exam; the state portion (license law, cancellation notice periods, minimum auto limits, financial responsibility rules) is separate.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need pre-licensing education before I can take the exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Pre-licensing hours vary by state. Some states require 20 to 40 hours of approved coursework for each line before you can sit for the exam, others require none. Check your state's insurance department for the requirement, then use these tests to find out whether you actually know the material.",
          },
        },
        {
          "@type": "Question",
          name: "What is hardest about the P&C exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Telling the ISO forms apart (HO-2 versus HO-3 versus HO-5, DP-1 versus DP-3), the homeowners special limits, the Personal Auto Policy parts and their small figures, and the arithmetic for coinsurance, pro rata other insurance and split limits. Every explanation here spells out the number or the calculation and why the tempting wrong answer fails.",
          },
        },
        {
          "@type": "Question",
          name: "Is this the same as the life and health insurance exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Property and casualty and life and health are separate license lines with separate exams, though both share the same insurance basics and agency law. Tigertest has a separate Life & Health practice test. Start for free with no account required: every training set and practice test is free except the final one of each, which is part of Tigertest Premium (one payment, no subscription).",
          },
        },
        classFaqJsonLd("pnc"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "Insurance Basics & Underwriting", weight: "14%" },
  { name: "Policy Provisions & Conditions", weight: "14%" },
  { name: "Dwelling & Homeowners", weight: "18%" },
  { name: "Personal Auto", weight: "18%" },
  { name: "Commercial Property & BOP", weight: "16%" },
  { name: "Commercial Liability & Workers Comp", weight: "12%" },
  { name: "Flood, Surety & Other Coverages", weight: "8%" },
];

export default function PncLandingPage() {
  return (
    <div data-theme="pnc" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free Property &amp; Casualty Insurance Practice Test 2026
          </h1>
          <ExamLandingHero
            dashboardHref="/property-casualty-insurance/dashboard"
            shortName="P&C"
            subtitle="200 questions on the general portion of the P&C producer exam. Free to start, no account needed."
            shots={{ mobile: "/landing/pnc-mobile.png", desktop: "/landing/pnc-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="pnc" />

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
                Four training sets, one per topic area, from Insurance Basics &amp; Policy Provisions to Personal Auto. Master a topic, then take a test and aim for 70 percent. Questions you miss come back until you have mastered them.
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
                Four 50-question tests that sample every content area the way the real general portion does, with the arithmetic written out on every coinsurance, pro rata and split-limit item.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* State practice */}
      <div className="max-w-5xl mx-auto px-6 pb-16 md:pb-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-4">
          State Practice: 13 States
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 text-center max-w-2xl mx-auto mb-10">
          In each state, shorter mixed tests and a full-length exam cover national topics and state insurance law. Progress is saved separately for each state.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {statePractice.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="block bg-gray-50 dark:bg-gray-950 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 hover:border-brand transition-colors"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-2">{s.name}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-3">{s.body}</p>
              <span className="text-brand-dark font-semibold">{s.name} practice exam &rarr;</span>
            </a>
          ))}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-6">
          Practice only. Not affiliated with any state regulator, PSI, Pearson VUE or Prometric, and a practice score does not predict your exam result.
        </p>
      </div>

      {/* Blueprint */}
      <div className="bg-gray-50 dark:bg-gray-950 py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">
                Built on the P&amp;C General Portion
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Every state&apos;s property and casualty exam opens with a general portion built on the same ISO forms: the dwelling and homeowners policies, the Personal Auto Policy, the commercial package and businessowners policies, the CGL and the workers compensation policy. The practice tests here give homeowners and auto the most weight because that is where exam questions and candidate mistakes pile up.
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
                src={getTigerAsset("pnc", 3)}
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
            How to Pass the P&amp;C Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Learn the forms as a family</h3>
              <p>
                DP-1, DP-2 and DP-3 go from fire-only to open perils on the dwelling. HO-2 is named perils, HO-3 is open perils on the building and named perils on contents, HO-5 is open perils on both, HO-4 is for renters, HO-6 for condo owners and HO-8 for older homes. Know which valuation each uses and the question usually answers itself.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Memorize the small numbers</h3>
              <p>
                $200 for money, $1,500 for jewelry theft, $2,500 for firearms and silverware, $500 per tree, two weeks of civil authority under the HO forms and four weeks under business income, $20 a day up to $600 for transportation under Part D, $200 a day for loss of earnings under the PAP and $250 under the CGL. These are the figures the exam swaps to build wrong answers.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Practice the three calculations</h3>
              <p>
                Coinsurance is did over should, times the loss, minus the deductible. Pro rata other insurance is each policy&apos;s limit over the total limits. Split limits cap each injured person first, then the accident, then property damage. Work them until they take thirty seconds, because the exam gives you a calculator but no formula sheet.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Fix your misses, then book the state portion</h3>
              <p>
                Tigertest tracks your accuracy by content area. Most states pass at 70 percent, so after each practice test drill the questions you missed, retrain your weakest topic, and retake until you clear 85 percent with room to spare, then spend your last week on your state&apos;s own license law, which this site covers for 12 states.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          P&amp;C Exam Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How many questions are on the property and casualty insurance exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              A combined property and casualty producer exam typically has 100 to 150 scored questions with 2 to 3 hours to finish, delivered through Pearson VUE, PSI or Prometric depending on the state. Most states pass at 70 percent. The exam has a general portion and a state portion, and each state sets the exact count and time.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Does this cover my state&apos;s exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Shorter mixed tests and a full-length exam cover national topics and state law in these states: California, Florida, Georgia, Illinois, Michigan, New Jersey, New York, North Carolina, Ohio, Pennsylvania, Texas, Virginia and Washington. For other states, the 200-question bank covers the general portion shared by every state&apos;s exam; the state portion (license law, cancellation notice periods, minimum auto limits, financial responsibility rules) is separate.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Do I need pre-licensing education before I can take the exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Pre-licensing hours vary by state. Some states require 20 to 40 hours of approved coursework for each line before you can sit for the exam, others require none. Check your state&apos;s insurance department for the requirement, then use these tests to find out whether you actually know the material.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What is hardest about the P&amp;C exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Telling the ISO forms apart (HO-2 versus HO-3 versus HO-5, DP-1 versus DP-3), the homeowners special limits, the Personal Auto Policy parts and their small figures, and the arithmetic for coinsurance, pro rata other insurance and split limits. Every explanation here spells out the number or the calculation and why the tempting wrong answer fails.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Is this the same as the life and health insurance exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              No. Property and casualty and life and health are separate license lines with separate exams, though both share the same insurance basics and agency law. Tigertest has a separate Life &amp; Health practice test. Start for free with no account required: every training set and practice test is free except the final one of each, which is part of Tigertest Premium (one payment, no subscription).
            </p>
          </div>
          <ExamClassFaq examId="pnc" />
        </div>
      </div>

      <ExamSampleQuestions examId="pnc" />

      <ExamRelatedTests examId="pnc" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Ready to Pass the P&amp;C Exam?</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 questions across the whole general portion.</p>
          <ExamLandingCTA dashboardHref="/property-casualty-insurance/dashboard" />
        </div>
      </div>
    </div>
  );
}
