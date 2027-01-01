import "@/lib/banks/cslblaw";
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
import { ExamSampleQuestions } from "@/components/exam/ExamSampleQuestions";
import { examLandingAlternates, examOffers } from "@/lib/examSeo";

const siteUrl = SITE_URL;

const title = "Free California CSLB Law and Business Practice Test 2027";
const description =
  "Study California CSLB Law and Business with 200 original questions. Four 50-question practice tests cover licensing, employment, contracts, liens and safety.";

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "CSLB law and business practice test, California contractor license exam, CSLB law questions, California contractor law test",
  alternates: {
    canonical: `${siteUrl}/california-contractor-law-practice-test`,
    languages: examLandingAlternates("cslblaw"),
  },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/california-contractor-law-practice-test`,
    images: [{ url: shareImageUrl("cslblaw"), width: 1200, height: 630, alt: "California CSLB Law and Business practice questions" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("cslblaw")],
    title,
    description,
  },
};

const faq = [
  {
    "q": "Which California contractor exam does this cover?",
    "a": "This covers CSLB Law and Business, the shared licensing examination across contractor classifications. It does not cover a separate trade-class examination."
  },
  {
    "q": "How long is the real examination?",
    "a": "CSLB allows 3 hours 30 minutes. Its checked study guide does not state a question count. Tigertest uses four representative 50-question practice blocks and does not simulate the official length or clock."
  },
  {
    "q": "What score do I need to pass?",
    "a": "CSLB directs applicants to inquire about the required percentage because it varies by examination. Tigertest uses an editorial practice target of 70%, or 35 of 50. This is not an official passing score."
  },
  {
    "q": "Which outline and laws do these questions follow?",
    "a": "The bank follows the seven-domain CSLB outline in the March 2026 guide, effective for examinations from December 1, 2021. Questions use rules checked on January 1, 2027. New for 2027: under SB 342, a contractor on a public works, commercial, institutional or qualifying multi-unit contract can sue for pay for work done while licensed, if licensed when the contract was signed. Homeowners can still recover everything paid to an unlicensed contractor. SB 1263 sets which licenses can remove debris after a disaster."
  },
  {
    "q": "How much practice is free?",
    "a": `108 training questions across two topic sets and two practice tests are free with no account. Premium is a one-time US ${usPremiumPriceText()} purchase that adds the other 92 training questions, two more practice tests and full statistics.`
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest California CSLB Law and Business Practice Test",
      description,
      url: `${siteUrl}/california-contractor-law-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("cslblaw", "USD"),
      featureList: ["200 original questions", "Four 50-question tests", "Four topic sets", "Answer explanations"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [...faq.map(({ q, a }) => ({
        "@type": "Question", name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })), classFaqJsonLd("cslblaw")],
    },
  ],
};

const contentAreas = [
  {
    "name": "Business Organization and Licensing",
    "weight": "7 of 50"
  },
  {
    "name": "Business Finances",
    "weight": "7 of 50"
  },
  {
    "name": "Employment Requirements",
    "weight": "10 of 50"
  },
  {
    "name": "Insurance and Liens",
    "weight": "6 of 50"
  },
  {
    "name": "Contract Requirements and Execution",
    "weight": "10 of 50"
  },
  {
    "name": "Public Works",
    "weight": "3 of 50"
  },
  {
    "name": "Safety",
    "weight": "7 of 50"
  }
];

export default function CaliforniaContractorLawLandingPage() {
  return (
    <div data-theme="cslblaw" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free California CSLB Law and Business Practice Test 2027
          </h1>
          <ExamLandingHero
            dashboardHref="/california-contractor-law/dashboard"
            shortName="California CSLB Law and Business"
            subtitle="200 original questions for California CSLB Law and Business. Four 50-question practice tests. Free to start, no account needed."
            shots={{ mobile: "/landing/cslblaw-mobile.png", desktop: "/landing/cslblaw-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="cslblaw" />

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
                Each representative block covers all seven CSLB domains. The 35-of-50 practice target is chosen by Tigertest, not an official passing score.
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
                What Each California CSLB Law and Business Practice Test Covers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                The official approximate weights are 13%, 15%, 20%, 12%, 21%, 5% and 14%. The counts below round those weights for a 50-question practice block. The owner guide does not state the real question count.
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
                src={getTigerAsset("cslblaw", 3)}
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
            How to Study for the California CSLB Law and Business Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Identify the California rule</h3>
              <p>Separate licensing duties from contract obligations. Identify the responsible person and the event that triggers a notice or filing.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Work through the numbers</h3>
              <p>Practice ratios, cost control and payroll calculations. Check which figures belong in the calculation before choosing an answer.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Follow the project paperwork</h3>
              <p>Connect written contracts, change orders, progress payments, preliminary notices and lien releases. Each document serves a different purpose.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Apply California workplace rules</h3>
              <p>Review DIR employment and public-works requirements alongside Cal/OSHA construction rules. Check the applicable scope and any stated exceptions.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          California CSLB Law and Business Exam Questions
        </h2>
        <div className="space-y-8">
          {faq.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{a}</p>
            </div>
          ))}
          <ExamClassFaq examId="cslblaw" />
        </div>
      </div>

      <ExamSampleQuestions examId="cslblaw" />

      <ExamRelatedTests examId="cslblaw" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Try Your First California CSLB Law and Business Practice Test</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start with Organization and Finances or try a mixed 50-question practice test.</p>
          <ExamLandingCTA dashboardHref="/california-contractor-law/dashboard" />
        </div>
      </div>
    </div>
  );
}
