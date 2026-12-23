import "@/lib/v2/banks/toeicread";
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
import { SampleQuestionsV2 } from "@/components/v2/SampleQuestionsV2";
import { examOffers } from "@/lib/examSeo";
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("toeicread");

const siteUrl = SITE_URL;

const title = `Free TOEIC Reading Practice Test ${YEAR} - Parts 5 to 7`;
const metaDescription =
  "Practise TOEIC Reading in 25-question sittings, try six topic drills or take a full 75-minute mock. Includes 200 original questions with explanations.";
const description =
  "Practise the Reading section of the standard TOEIC Listening & Reading test with 200 original questions across two 100-question forms. Take each form in four 25-question sittings or as a single 75-minute mock. Both cover Parts 5 to 7: incomplete sentences, text completion and reading comprehension. Six drills reuse Test 1; Test 2 is held out of drills. Results show practice percent correct and the actual correct count, with no official score conversion.";

const faqs = [
  {
    "q": "What is on the standard TOEIC Reading section?",
    "a": "Reading has 100 questions in 75 minutes. Part 5 contains 30 incomplete sentences, Part 6 has 16 text-completion questions, and Part 7 has 29 single-passage questions and 25 multiple-passage questions. Every question offers four choices and one best answer."
  },
  {
    "q": "How are these practice tests organised?",
    "a": "Each practice test starts in four sittings of 25 questions. You get 18 minutes 45 seconds per sitting, or you can practise untimed. Submit a sitting to see your score and come back for the next one. Each passage stays with its questions. Choose the full mock before starting to take all 100 in 75 minutes."
  },
  {
    "q": "Do the drills contain different questions from the tests?",
    "a": "The six drills use the 100 questions in Practice Test 1. Practice Test 2 contains 100 separate questions that never appear in drills. There are 200 unique questions altogether, not 300. Every passage, question and explanation is original practice material."
  },
  {
    "q": "Will I get an official TOEIC score?",
    "a": "No. Results show your practice percent correct and actual correct count. On a full form, 75 correct out of 100 is 75%. Each short sitting also shows a score out of 25. Tigertest does not convert this into an official TOEIC score or predict a pass. Your selected goal is a personal practice target."
  },
  {
    "q": "Does this cover the whole TOEIC exam?",
    "a": "This product covers Reading Parts 5 to 7 of the standard TOEIC Listening & Reading test. It does not cover Listening, Speaking, Writing or the adaptive institutional test format. TOEIC is a registered trademark of ETS. ETS is not affiliated with and does not sponsor or endorse Tigertest."
  },
  {
    "q": "Is TOEIC Reading practice free?",
    "a": "It is free to start, with no account required. Practice Test 1 and the first three drills are free. Premium adds Practice Test 2, the other three drills and full stats, with one payment at your local price and no subscription. Create a free account to save progress across devices."
  }
];

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    "TOEIC reading practice test, TOEIC reading section, TOEIC Part 5, TOEIC Part 6, TOEIC Part 7, incomplete sentences, text completion, TOEIC reading comprehension",
  alternates: {
    canonical: `${siteUrl}/toeic-reading-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/toeic-reading-practice-test`,
    images: [{ url: shareImageUrl("toeicread"), width: 1200, height: 630, alt: "Tigertest free TOEIC Reading practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("toeicread")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free TOEIC Reading Practice Test",
      description,
      url: `${siteUrl}/toeic-reading-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("toeicread"),
      featureList: [
        "200 original Reading questions with explanations",
        "Four 25-question sittings per test, with an optional 100-question full mock",
        "Parts 5 to 7: incomplete sentences, text completion and reading comprehension",
        "Six drills reusing Test 1; Test 2 held out of drills",
        "Practice percent correct and actual correct counts, with no official score conversion",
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
        classFaqJsonLd("toeicread"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "Part 5: incomplete sentences", weight: "30 of 100 questions" },
  { name: "Part 6: text completion", weight: "16 of 100 questions" },
  { name: "Part 7: single passages", weight: "29 of 100 questions" },
  { name: "Part 7: multiple passages", weight: "25 of 100 questions" },
];

export default function ToeicReadingLandingPage() {
  return (
    <div data-theme="toeicread" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free TOEIC Reading Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/toeic-reading/dashboard"
            shortName="TOEIC Reading"
            subtitle="Take 25 questions at a time and pick up where you left off, or try a full 75-minute Reading mock. Free to start, no account needed."
            shots={{ mobile: "/landing/toeicread-mobile.png", desktop: "/landing/toeicread-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="toeicread" />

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
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">Drills by Task Type</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Six drills cover grammar, vocabulary, text completion, short texts, longer texts and multiple texts. They reuse the 100 questions in Practice Test 1. Questions you miss come back until you have mastered them.
              </p>
            </div>
          </div>
          <div className="relative pt-8">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 rounded-full flex items-center justify-center shadow-sm">
              <Monitor className="w-7 h-7 text-gray-500 dark:text-gray-400" />
            </div>
            <div className="bg-gray-50 dark:bg-gray-950 rounded-2xl p-8 pt-12 text-center">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">Reading Practice Tests</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Take each test in four sittings of 25 questions. Finish a sitting to see your score, then come back when you have time for the next one. For exam-day pacing, choose the full 100-question mock. Practice Test 2 uses questions you have never seen in the drills.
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
                Practise Reading Parts 5 to 7
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Each form follows the standard Reading question counts: 30 sentence items, four completion texts, ten single passages and five groups of related documents. Results show your actual number correct and practice percent correct. This product covers Reading only and provides no official score conversion.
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
                src={getTigerAsset("toeicread", 3)}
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
            How to Practise TOEIC Reading
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Use the whole sentence</h3>
              <p>
                Read around the gap before choosing. Check which word form fits the structure, then whether its meaning fits the sentence.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Follow the connection between sentences</h3>
              <p>
                For text completion, check what the sentences before and after the gap contribute. A grammatically possible answer must also connect the ideas.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Find evidence for each answer</h3>
              <p>
                Match the answer to the meaning of the document. A choice can repeat words from the text while describing a different person, time or purpose.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Connect the documents</h3>
              <p>
                In multiple-text questions, identify how the documents relate. Track names, dates and changes across the set, then review explanations for any missed connections.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          TOEIC Reading Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{f.q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.a}</p>
            </div>
          ))}
          <ExamClassFaq examId="toeicread" />
        </div>
      </div>

      <SampleQuestionsV2 examId="toeicread" />

      <ExamRelatedTests examId="toeicread" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start TOEIC Reading Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 original questions across two full forms.</p>
          <ExamLandingCTA dashboardHref="/toeic-reading/dashboard" />
        </div>
      </div>
    </div>
  );
}
