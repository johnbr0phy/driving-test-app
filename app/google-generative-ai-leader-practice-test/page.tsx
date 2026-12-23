import "@/lib/banks/genaileader";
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
import { examLandingAlternates, examOffers } from "@/lib/examSeo";
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("genaileader");

const siteUrl = SITE_URL;

const title = `Free Google Generative AI Leader Practice Test ${YEAR}`;
const metaDescription = "Prepare for Google Cloud Generative AI Leader with 200 original questions, four topic sets and four 50-question practice tests. Raw scores. Free to start.";
const description = "Study Google Cloud Generative AI Leader topics through 200 original questions, four topic sets and four nonoverlapping 50-question practice tests. Review explanations and saved progress. Raw practice scores have no official pass conversion.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords: `Google Generative AI Leader practice test, Google Cloud gen AI certification, Gemini exam prep, Generative AI Leader questions ${YEAR}`,
  alternates: {
    canonical: `${siteUrl}/google-generative-ai-leader-practice-test`,
    languages: examLandingAlternates("genaileader"),
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/google-generative-ai-leader-practice-test`,
    images: [{ url: shareImageUrl("genaileader"), width: 1200, height: 630, alt: "Tigertest Generative AI Leader practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("genaileader")],
    title,
    description: metaDescription,
  },
};

const faqs = [
  {
    "question": "What is the real Generative AI Leader exam format?",
    "answer": "Google lists 50 to 60 multiple-choice questions in 90 minutes. These practice tests have 50 original single-answer questions each. They are representative practice, not copies of official forms or an exact official interface."
  },
  {
    "question": "What score do I need to pass?",
    "answer": "Google reports pass or fail but does not publish a numeric passing threshold. Tigertest shows correct answers out of 50 and a raw percentage. It does not convert those results into an official score or predict a pass."
  },
  {
    "question": "Which topics do these questions cover?",
    "answer": "The official guide allocates approximately 30 percent to AI fundamentals, 35 percent to Google Cloud offerings, 20 percent to improving model output, and 15 percent to business strategy. Our 50-question tests round those shares to 30, 36, 20 and 14 percent."
  },
  {
    "question": "What is free and what does Premium add?",
    "answer": "You can start without an account. Free steps include Test 1 and introductory training. A one-time Premium purchase unlocks the remaining practice and training steps plus full statistics. Training and tests use the same 200-question bank; the four tests do not overlap each other."
  },
  {
    "question": "Is this an official Google product?",
    "answer": "No. Tigertest is independent and is not affiliated with or endorsed by Google. The questions are original study material based on public official documentation. Use the current Google exam guide alongside your practice; product names and capabilities can change."
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free Generative AI Leader Practice Tests",
      description,
      url: `${siteUrl}/google-generative-ai-leader-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("genaileader"),
      featureList: ["200 original questions", "Four nonoverlapping 50-question practice tests", "Four topic training sets", "Raw scores and explanations", "Saved progress"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question", name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const contentAreas = [
  { name: "AI Fundamentals", weight: "30%" },
  { name: "Google Cloud Offerings", weight: "36%" },
  { name: "Improving Model Output", weight: "20%" },
  { name: "Business Strategy", weight: "14%" },
];

export default function GenerativeAiLeaderLandingPage() {
  return (
    <div data-theme="genaileader" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free Google Generative AI Leader Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/google-generative-ai-leader/dashboard"
            shortName="Generative AI Leader"
            subtitle="200 original questions, four topic sets and four 50-question practice tests. Free to start, no account needed."
            shots={{ mobile: "/landing/genaileader-mobile.png", desktop: "/landing/genaileader-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="genaileader" />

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
                Four topic sets cover AI fundamentals, Google applications, platforms and model output, and deployment and governance. Work through a topic at your own pace. Progress saves, and missed questions return for review.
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
                Four nonoverlapping 50-question practice tests use the same 200-question bank as training. Results show raw correct counts and explanations. The real exam has 50 to 60 questions in 90 minutes; no official score conversion is claimed.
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
                Based on the Google Exam Guide
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                The official guide has four domains with approximate weights of 30, 35, 20 and 15 percent. The practice proportions below round those weights to whole questions. Study Google applications, platform choices, prompting and evaluation alongside business strategy. These are original single-answer study questions based on public primary documents.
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
                src={getTigerAsset("genaileader", 3)}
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
            How to Study for Generative AI Leader
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Start with the concepts</h3>
              <p>Distinguish model training from inference, generation from prediction, and model capabilities from the surrounding application. Use the explanations to understand why the other choices do not fit.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Connect products to business needs</h3>
              <p>Compare Google applications, platforms and tools by the task they support. Recognize when a requirement concerns information retrieval, model development, workflow integration or infrastructure.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Separate output quality from confidence</h3>
              <p>Review grounding, evaluation and human oversight. Fluent wording and citations do not by themselves establish that every claim is correct. Check the supporting evidence and the intended task.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Use your raw scores to plan review</h3>
              <p>Review missed questions by topic and revisit the official guide. Your practice percentage measures performance on these questions; it is not an official passing score or a readiness verdict.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          Generative AI Leader Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          {faqs.map(({ question, answer }) => (
            <div key={question}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{question}</h3>
              <p className="text-gray-600 dark:text-gray-300">{answer}</p>
            </div>
          ))}
        </div>
      </div>

      <ExamSampleQuestions examId="genaileader" />

      <ExamRelatedTests examId="genaileader" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your Generative AI Leader Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. Build understanding across the four official domains.</p>
          <ExamLandingCTA dashboardHref="/google-generative-ai-leader/dashboard" />
        </div>
      </div>
    </div>
  );
}
