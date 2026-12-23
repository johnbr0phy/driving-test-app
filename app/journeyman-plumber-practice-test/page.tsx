import "@/lib/banks/plumberjourney";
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
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("plumberjourney");

const siteUrl = SITE_URL;

const title = `Free Journeyman Plumber Practice Test ${YEAR} - IPC Exam Prep`;
const metaDescription =
  "Journeyman plumber exam practice, free to start: 200 original questions on the 2021 International Plumbing Code, in the proportions of ICC's journeyman plumber outline, with every answer explained.";
const description =
  "Practice for a journeyman plumber license exam on the International Plumbing Code, free to start: 200 original questions written from the 2021 IPC and weighted like ICC's National Journeyman Plumber outline. Four 50-question practice tests and four training sets: general regulations and testing; materials, water heaters and fixtures; water supply and sanitary drainage; and vents, traps and storm drainage.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    "journeyman plumber practice test, journeyman plumber exam, plumber license exam, international plumbing code practice test, ipc exam questions, icc journeyman plumber, plumbing code questions, plumbing exam prep",
  alternates: {
    canonical: `${siteUrl}/journeyman-plumber-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/journeyman-plumber-practice-test`,
    images: [{ url: shareImageUrl("plumberjourney"), width: 1200, height: 630, alt: "Tigertest journeyman plumber practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("plumberjourney")],
    title,
    description: metaDescription,
  },
};

const faqs = [
  {
    q: "What is the journeyman plumber exam?",
    a: "It is the written exam a state, county or city requires before it licenses a journeyman plumber, who then works under a master plumber or licensed contractor. There is no single national license. Many jurisdictions that have adopted the International Plumbing Code accept the International Code Council's National Journeyman Plumber exam; others write their own through a testing company, and some test the Uniform Plumbing Code instead.",
  },
  {
    q: "How many questions are on the ICC journeyman plumber exam, and what is the passing score?",
    a: "ICC's National Journeyman Plumber exam on the 2021 International Plumbing Code is 70 multiple-choice questions in 4 hours, open book. From December 1, 2026 ICC offers it with a 70% or a 75% passing score, and your jurisdiction says which one it requires. A state that writes its own exam sets its own count, time and pass mark, so check your board's candidate bulletin. The practice tests here use 70%.",
  },
  {
    q: "Which edition of the Plumbing Code does my exam use?",
    a: "The one your jurisdiction has adopted. ICC publishes its plumber exams for the 2015, 2018 and 2021 International Plumbing Code, and many states and cities add their own amendments on top. These questions follow the 2021 model code, so check any number against the edition and amendments your exam names. If your state uses the Uniform Plumbing Code, this is not the right practice test.",
  },
  {
    q: "What does this practice test cover?",
    a: "The seven content areas of ICC's outline: general regulations (installation, definitions, testing, materials and water heaters), plumbing fixtures, water supply and distribution with backflow protection, sanitary drainage with sumps and indirect waste, vents, traps and interceptors, and storm drainage. It does not cover fuel gas, medical gas, isometric drawings, state licensing law or business questions, which some exams add.",
  },
  {
    q: "Are these real exam questions?",
    a: "No. Every question is original, written by Tigertest from the text of the 2021 International Plumbing Code. Tigertest is not affiliated with the International Code Council, Pearson VUE or any state licensing board, and no real exam or prep book question was used.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Journeyman Plumber Practice Test",
      description,
      url: `${siteUrl}/journeyman-plumber-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("plumberjourney"),
      featureList: [
        "200 journeyman plumber practice questions",
        "4 practice tests of 50 questions",
        "4 training sets by code topic",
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
        classFaqJsonLd("plumberjourney"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "General Regulations (installation, definitions, testing, materials, water heaters)", weight: "40%" },
  { name: "Plumbing Fixtures", weight: "16%" },
  { name: "Water Supply & Distribution", weight: "14%" },
  { name: "Sanitary Drainage & Indirect Waste", weight: "14%" },
  { name: "Plumbing Vents", weight: "8%" },
  { name: "Traps, Interceptors & Separators", weight: "6%" },
  { name: "Storm Drainage", weight: "2%" },
];

export default function JourneymanPlumberLandingPage() {
  return (
    <div data-theme="plumberjourney" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free Journeyman Plumber Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/journeyman-plumber/dashboard"
            shortName="Journeyman Plumber"
            subtitle="200 journeyman plumber questions on the 2021 Plumbing Code and four 50-question tests. Free to start, no account needed."
            shots={{ mobile: "/landing/plumberjourney-mobile.png", desktop: "/landing/plumberjourney-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="plumberjourney" />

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
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">Train by Topic</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Four training sets that follow the Plumbing Code: general regulations and testing; materials, water heaters and fixtures; water supply and sanitary drainage; and vents, traps and storm drainage. Questions you miss come back until you have mastered them.
              </p>
            </div>
          </div>
          <div className="relative pt-8">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 rounded-full flex items-center justify-center shadow-sm">
              <Monitor className="w-7 h-7 text-gray-500 dark:text-gray-400" />
            </div>
            <div className="bg-gray-50 dark:bg-gray-950 rounded-2xl p-8 pt-12 text-center">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">50-Question Practice Tests</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Four practice tests of 50 questions weighted like ICC&apos;s outline, with 70% to pass. No question appears in more than one test, and every answer comes with a short explanation.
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
                Weighted Like ICC&apos;s Outline
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Each 50-question practice test follows the content outline ICC publishes for its National Journeyman Plumber exam on the 2021 International Plumbing Code: 20 questions on general regulations, 8 on fixtures, 7 each on water supply and sanitary drainage, 4 on vents, 3 on traps and interceptors and 1 on storm drainage.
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
                src={getTigerAsset("plumberjourney", 3)}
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
            How to Pass the Journeyman Plumber Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Get the code book your exam names</h3>
              <p>
                ICC&apos;s exam is open book, so the edition your jurisdiction names is your most important tool. Tab the chapters (2 definitions, 3 general, 4 fixtures, 5 water heaters, 6 water supply, 7 drainage, 8 indirect waste, 9 vents, 10 traps, 11 storm) and learn where each table sits.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Learn the numbers that come up most</h3>
              <p>
                A 10-foot head or 5 psi for 15 minutes on a drainage test, 1/4 inch per foot on small drains, 15 inches from a water closet&apos;s center to a side wall, 80 psi before a pressure-reducing valve, a 2 to 4 inch trap seal, 6 feet from a 1 1/2 inch trap to its vent. Knowing them saves time for the look-ups.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Practice the tables</h3>
              <p>
                Drainage fixture units, building drain and branch capacities, hanger spacing, trap-to-vent distances, air gaps and grease interceptor capacity. Add up the fixture units, find the row, then read across.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Check your local amendments</h3>
              <p>
                States and cities change the model code: vent heights, air tests on plastic pipe, cleanout locations and frost depths are common ones. Read your board&apos;s bulletin, mark the amendments in your book, then take the 50-question tests here and aim for 85% before your exam.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          Journeyman Plumber Exam Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{f.q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.a}</p>
            </div>
          ))}
          <ExamClassFaq examId="plumberjourney" />
        </div>
      </div>

      <ExamSampleQuestions examId="plumberjourney" />

      <ExamRelatedTests examId="plumberjourney" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Ready for Your Journeyman Plumber Exam?</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 questions across the Plumbing Code.</p>
          <ExamLandingCTA dashboardHref="/journeyman-plumber/dashboard" />
        </div>
      </div>
    </div>
  );
}
