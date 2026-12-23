import "@/lib/banks/kcna";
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
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("kcna");

const siteUrl = SITE_URL;
const title = `Free KCNA Practice Test ${YEAR} - Kubernetes and Cloud Native Associate`;
const description = "200 original KCNA questions across the current CNCF domains. Four 50-question practice blocks, topic training, saved progress and explanations. Free to start.";

export const metadata: Metadata = {
  title, description,
  keywords: "KCNA practice test, Kubernetes and Cloud Native Associate, CNCF KCNA questions, Kubernetes fundamentals, cloud native exam prep",
  alternates: { canonical: `${siteUrl}/kcna-practice-test` },
  openGraph: { title, description, url: `${siteUrl}/kcna-practice-test`, images: [{ url: shareImageUrl("kcna"), width: 1200, height: 630, alt: "Tigertest KCNA practice" }], siteName: "Tigertest", type: "website" },
  twitter: { card: "summary_large_image", title, description, images: [shareImageUrl("kcna")] },
};

const faqs = [
  {
    "question": "How many questions are on the real KCNA exam?",
    "answer": "The official KCNA exam has 60 multiple-choice questions in 90 minutes and is delivered online with proctoring. Tigertest offers four shorter, nonoverlapping 50-question practice blocks, not full-length mocks."
  },
  {
    "question": "What score is needed to pass KCNA?",
    "answer": "The Linux Foundation publishes a 75% passing score. Tigertest uses that percentage as a practice target, which requires at least 38 correct answers in a 50-question block. Practice results do not predict an official exam result."
  },
  {
    "question": "Which KCNA curriculum does this bank follow?",
    "answer": "The current CNCF curriculum checked November 29, 2026 allocates 44% to Kubernetes Fundamentals, 28% to Container Orchestration, 16% to Cloud Native Application Delivery and 12% to Cloud Native Architecture. Each practice block preserves those proportions."
  },
  {
    "question": "What is included for free and with Premium?",
    "answer": "You can start without an account. The shared dashboard makes half its eight steps free, including Test 1; Premium opens the remaining training and tests. Progress is saved so you can return to an unfinished topic. Premium is a one-time purchase at the local price shown before checkout."
  },
  {
    "question": "Are these official CNCF or Linux Foundation exam questions?",
    "answer": "No. These are 200 original, four-option single-answer study questions based on public primary documentation. They are not official questions or an exact simulation of the exam interface. Tigertest is independent and is not endorsed by CNCF or the Linux Foundation; credential and project names belong to their owners."
  }
];

const contentAreas = [
  {
    "name": "Kubernetes Fundamentals",
    "weight": "44%"
  },
  {
    "name": "Container Orchestration",
    "weight": "28%"
  },
  {
    "name": "Cloud Native Application Delivery",
    "weight": "16%"
  },
  {
    "name": "Cloud Native Architecture",
    "weight": "12%"
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebApplication", name: "Tigertest KCNA Practice", description, url: `${siteUrl}/kcna-practice-test`, applicationCategory: "EducationalApplication", operatingSystem: "Any", offers: examOffers("kcna"), featureList: ["200 original questions", "Four 50-question practice blocks", "Four training parts", "Saved progress and explanations"], publisher: { "@id": `${siteUrl}/#organization` } },
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Tigertest", url: siteUrl },
    { "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
  ],
};

export default function KcnaLandingPage() {
  return (
    <div data-theme="kcna" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free KCNA Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/kubernetes-cloud-native-associate/dashboard"
            shortName="KCNA"
            subtitle="200 original questions in four 50-question practice blocks, with topic training and explanations. Free to start, no account needed."
            shots={{ mobile: "/landing/kcna-mobile.png", desktop: "/landing/kcna-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="kcna" />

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
                Four training parts cover cluster objects and workloads, placement and images, orchestration, and delivery and architecture. Start each part independently, save progress, and revisit questions you miss.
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
                Four nonoverlapping 50-question practice blocks follow the current domain weights. Each question has four choices, one answer and an explanation. These are shorter concept-practice blocks, not full 60-question, 90-minute exam simulations.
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
                Built on the Current CNCF Curriculum
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Kubernetes fundamentals accounts for 44% of the current KCNA curriculum, container orchestration 28%, cloud native application delivery 16%, and cloud native architecture 12%. Every practice block contains 22, 14, 8 and 6 questions respectively. The bank uses original questions drawn from public CNCF and upstream project documentation. The owner confirms a multiple-choice exam; this study tool does not reproduce its question types or interface.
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
                src={getTigerAsset("kcna", 3)}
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
            How to Study for KCNA
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Connect objects to their responsibilities</h3>
              <p>
                Distinguish the API server, scheduler, controllers and node components. Then compare Pods, Deployments, Jobs and other workload resources by the behavior each manages.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Trace a request through the system</h3>
              <p>
                Follow traffic from a client through name resolution and a Service to a Pod. Compare that path with storage attachment and API authorization so similar terms remain distinct.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Separate delivery from runtime operations</h3>
              <p>
                Compare continuous integration, delivery and deployment, then review GitOps and Helm. Relate logs, metrics and traces to the operational question each helps answer.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Review explanations and primary documentation</h3>
              <p>
                After each block, revisit missed questions and their explanations. Use the linked upstream sources to check unfamiliar concepts. A practice percentage is study feedback and does not predict an official result.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          KCNA Frequently Asked Questions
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

      <ExamSampleQuestions examId="kcna" />

      <ExamRelatedTests examId="kcna" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your KCNA Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 original questions across the four current domains.</p>
          <ExamLandingCTA dashboardHref="/kubernetes-cloud-native-associate/dashboard" />
        </div>
      </div>
    </div>
  );
}
