import "@/lib/banks/kcsa";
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

const YEAR = examYear("kcsa");

const siteUrl = SITE_URL;
const title = `Free KCSA Practice Test ${YEAR} - Kubernetes and Cloud Native Security Associate`;
const description = "200 original KCSA questions across the current CNCF domains. Four 50-question practice blocks, topic training, saved progress and explanations. Free to start.";

export const metadata: Metadata = {
  title, description,
  keywords: "KCSA practice test, Kubernetes and Cloud Native Security Associate, CNCF KCSA questions, Kubernetes security, cloud native security exam prep",
  alternates: { canonical: `${siteUrl}/kcsa-practice-test` },
  openGraph: { title, description, url: `${siteUrl}/kcsa-practice-test`, images: [{ url: shareImageUrl("kcsa"), width: 1200, height: 630, alt: "Tigertest KCSA practice" }], siteName: "Tigertest", type: "website" },
  twitter: { card: "summary_large_image", title, description, images: [shareImageUrl("kcsa")] },
};

const faqs = [
  {
    "question": "How many questions are on the real KCSA exam?",
    "answer": "The official KCSA exam has 60 multiple-choice questions in 90 minutes and is delivered online with proctoring. Tigertest offers four shorter, nonoverlapping 50-question practice blocks, not full-length mocks."
  },
  {
    "question": "What score is needed to pass KCSA?",
    "answer": "The Linux Foundation publishes a 75% passing score. Tigertest uses that percentage as a practice target, which requires at least 38 correct answers in a 50-question block. Practice results do not predict an official exam result."
  },
  {
    "question": "Which KCSA curriculum does this bank follow?",
    "answer": "The current CNCF curriculum checked November 29, 2026 allocates 14% to cloud native security overview, 22% to cluster components, 22% to security fundamentals, 16% to threat modeling, 16% to platform security and 10% to compliance and security frameworks. Each practice block preserves those proportions."
  },
  {
    "question": "What is included for free and with Premium?",
    "answer": "You can start without an account. The first two topic training sets and first two practice tests are free; Premium adds the other two training sets and two tests. Progress is saved so you can return to an unfinished topic. Premium is a one-time purchase at the local price shown before checkout."
  },
  {
    "question": "Are these official CNCF or Linux Foundation exam questions?",
    "answer": "No. These are 200 original, four-option single-answer study questions based on public primary documentation. They are not official questions or an exact simulation of the exam interface. Tigertest is independent and is not endorsed by CNCF or the Linux Foundation; credential and project names belong to their owners."
  }
];

const contentAreas = [
  {
    "name": "Cloud Native Security Overview",
    "weight": "14%"
  },
  {
    "name": "Kubernetes Cluster Components",
    "weight": "22%"
  },
  {
    "name": "Kubernetes Security Fundamentals",
    "weight": "22%"
  },
  {
    "name": "Kubernetes Threat Model",
    "weight": "16%"
  },
  {
    "name": "Platform Security",
    "weight": "16%"
  },
  {
    "name": "Compliance and Security Frameworks",
    "weight": "10%"
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebApplication", name: "Tigertest KCSA Practice", description, url: `${siteUrl}/kcsa-practice-test`, applicationCategory: "EducationalApplication", operatingSystem: "Any", offers: examOffers("kcsa"), featureList: ["200 original questions", "Four 50-question practice blocks", "Four training sets", "Saved progress and explanations"], publisher: { "@id": `${siteUrl}/#organization` } },
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Tigertest", url: siteUrl },
    { "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
  ],
};

export default function KcsaLandingPage() {
  return (
    <div data-theme="kcsa" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free KCSA Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            dashboardHref="/kcsa/dashboard"
            shortName="KCSA"
            subtitle="200 original questions in four 50-question practice blocks, with topic training and explanations. Free to start, no account needed."
            shots={{ mobile: "/landing/kcsa-mobile.png", desktop: "/landing/kcsa-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="kcsa" />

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
                Four independently startable topic sets cover security overview and threat modeling, cluster components, security fundamentals, and platform security with compliance. Save progress and revisit questions you miss.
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
                The six current KCSA domains use weights of 14%, 22%, 22%, 16%, 16% and 10%. Every practice block contains 7, 11, 11, 8, 8 and 5 questions respectively. Original questions draw on public CNCF and upstream documentation. Practice focuses on defensive configuration, security boundaries and assurance. It does not reproduce official questions or the exam interface.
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
                src={getTigerAsset("kcsa", 3)}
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
            How to Study for KCSA
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Trace security boundaries</h3>
              <p>
                Distinguish authentication, authorization and admission. Compare the responsibilities of cluster components, node controls and workload settings before choosing a safeguard.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Compare controls and their limits</h3>
              <p>
                Review what Pod Security, RBAC, NetworkPolicy and Secret handling each protect. Pay attention to exceptions, scope and the behavior of already-running workloads.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Connect delivery to assurance</h3>
              <p>
                Follow an artifact from its build environment through signing, distribution and deployment. Relate audit records, component inventories and assessment evidence to the security question each helps answer.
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
          KCSA Frequently Asked Questions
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

      <ExamSampleQuestions examId="kcsa" />

      <ExamRelatedTests examId="kcsa" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your KCSA Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 original questions across the six current domains.</p>
          <ExamLandingCTA dashboardHref="/kcsa/dashboard" />
        </div>
      </div>
    </div>
  );
}
