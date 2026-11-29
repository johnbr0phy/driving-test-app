import "@/lib/banks/hkiiqe3";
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

const title = "Free IIQE Paper 3 Practice Test 2026 - Long Term Insurance";
const metaDescription = "Practise Hong Kong IIQE Paper III with 200 original English questions on life plans, riders, policy provisions and claims. Four 50-question tests. Free to start.";
const description = "IIQE Paper III Long Term Insurance practice: 200 original English questions, four distinct 50-question tests and four topic sets. Learn life plans, annuities, riders, policy provisions, applications, underwriting and claims with explanations. Untimed practice, free to start.";
const premiumPrice = formatPrice(premiumPriceInCurrency("HKD"));

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    "iiqe paper 3 practice test, iiqe paper iii, long term insurance exam, hong kong life insurance exam, peak vtc iiqe practice, iiqe paper 3 study notes",
  alternates: {
    canonical: `${siteUrl}/iiqe-paper-3-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/iiqe-paper-3-practice-test`,
    images: [{ url: shareImageUrl("hkiiqe3"), width: 1200, height: 630, alt: "Tigertest free IIQE Paper 3 practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("hkiiqe3")],
    title,
    description: metaDescription,
  },
};

const faqs = [
  { q: "What is IIQE Paper III?", a: "Paper III is the Long Term Insurance paper of Hong Kong's Insurance Intermediaries Qualifying Examination. The PEAK Exam Centre within VTC administers it for the Insurance Authority. Candidates seeking to conduct long term insurance business, excluding linked business, normally need Paper I and Paper III unless exempted." },
  { q: "How many questions are on the real Paper III?", a: "The real paper has 50 multiple-choice questions in 75 minutes, presented in English and Chinese. The pass mark is 70%. Tigertest practice uses the same question count and pass line, with English questions and no timer." },
  { q: "What does IIQE Paper III cover?", a: "The 2022 Study Notes have five chapters: introduction to life insurance, types of life insurance and annuity, insurance riders, provisions of life insurance policies, and life insurance procedures. Their weights are 10%, 20%, 24%, 24% and 22%. Each practice test follows those weights with 5, 10, 12, 12 and 11 questions." },
  { q: "How do these practice tests differ from the real exam?", a: "Our 200 original questions form four distinct tests of 50 questions. No question repeats between those tests. The four training sets reuse the bank by topic. Practice is untimed and in English, and each question asks for one answer from four options; it does not reproduce the real paper's statement-combination format." },
  { q: "Is this practice free, and are these official questions?", a: "Start without an account: 108 training questions and two practice tests are free. Premium adds the other 92 training questions, Tests 3 and 4, and full stats. " + `The one-time Hong Kong price is ${premiumPrice}. ` + "These are original Tigertest questions, not official or past examination questions. Tigertest is not affiliated with the Insurance Authority, VTC or the PEAK Exam Centre." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free IIQE Paper 3 Practice Test",
      description,
      url: `${siteUrl}/iiqe-paper-3-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("hkiiqe3", "HKD"),
      featureList: [
        "200 original English IIQE Paper III questions",
        "4 distinct untimed tests of 50 questions",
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
  { name: "1. Introduction to Life Insurance", weight: "10%" },
  { name: "2. Types of Life Insurance and Annuity", weight: "20%" },
  { name: "3. Insurance Riders", weight: "24%" },
  { name: "4. Provisions of Life Insurance Policies", weight: "24%" },
  { name: "5. Life Insurance Procedures", weight: "22%" },
];

export default function IiqePaper3LandingPage() {
  return (
    <div data-theme="hkiiqe3" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free IIQE Paper 3 Practice Test 2026
          </h1>
          <ExamLandingHero
            dashboardHref="/iiqe-paper-3/dashboard"
            shortName="IIQE Paper 3"
            subtitle="200 original questions on long term insurance. Four 50-question practice tests. Free to start, no account needed."
            shots={{ mobile: "/landing/hkiiqe3-mobile.png", desktop: "/landing/hkiiqe3-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="hkiiqe3" />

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
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">Train One Chapter Group at a Time</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Work through Principles and Life Plans, Riders and Medical Benefits, Policy Provisions and Values, and Applications and Claims. Questions you miss return for more practice.
              </p>
            </div>
          </div>
          <div className="relative pt-8">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 rounded-full flex items-center justify-center shadow-sm">
              <Monitor className="w-7 h-7 text-gray-500 dark:text-gray-400" />
            </div>
            <div className="bg-gray-50 dark:bg-gray-950 rounded-2xl p-8 pt-12 text-center">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">Practise Across All Five Chapters</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Four distinct tests each contain 50 questions weighted by the Study Notes chapters, with a 70% pass line. Read the explanation after each answer. Training revisits the same bank by topic.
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
                Built on the Five Paper III Chapters
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                The real Paper III has 50 questions in 75 minutes and a 70% pass mark. Our English practice is untimed. Each test has 5 questions on principles, 10 on plans and annuities, 12 on riders, 12 on policy provisions and 11 on procedures.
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
                src={getTigerAsset("hkiiqe3", 3)}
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
            How to Pass IIQE Paper 3
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Compare the life insurance plans</h3>
              <p>Distinguish term, whole life, endowment, universal life and linked plans. Connect each plan to the protection it provides and the way benefits and premiums work.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Separate riders from the basic policy</h3>
              <p>Learn what disability, accident, critical illness and medical riders add. Check their benefit triggers and limits instead of assuming every rider pays on the same basis.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Follow a policy through its lifetime</h3>
              <p>Review application, underwriting, issuance and service, then compare maturity, death and surrender claims. Pay attention to who has the right to receive policy proceeds.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Read the current owner materials</h3>
              <p>Use the PEAK syllabus and Insurance Authority Study Notes alongside practice. Review explanations for missed questions and distinguish guaranteed policy benefits from non-guaranteed projections.</p>
            </div>

          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          IIQE Paper 3 Frequently Asked Questions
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

      <ExamSampleQuestions examId="hkiiqe3" />

      <ExamRelatedTests examId="hkiiqe3" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your IIQE Paper III Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 original questions across all five Paper III chapters.</p>
          <ExamLandingCTA dashboardHref="/iiqe-paper-3/dashboard" />
        </div>
      </div>
    </div>
  );
}
