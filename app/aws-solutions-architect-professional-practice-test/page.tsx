import "@/lib/v2/banks/awssap";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { v2LandingAlternates } from "@/lib/v2/spanishLandings";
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
import { SampleQuestionsV2 } from "@/components/v2/SampleQuestionsV2";
import { examOffers } from "@/lib/examSeo";
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("awssap");

const siteUrl = SITE_URL;

const title = `Free AWS Solutions Architect Professional Practice Test ${YEAR}`;
const metaDescription = "AWS Solutions Architect Professional SAP-C03 practice: 200 original scenario questions, eight drills and two 75-question tests in 180 minutes. Free to start.";
const description = "AWS Certified Solutions Architect - Professional (SAP-C03) practice with 200 original scenario questions weighted to the exam guide: cloud-native design, AI and hybrid integration, networks and data, identity and encryption, governance and compliance, cost, migration and resilience, and operational automation.";

const faqs = [
  {
    "q": "How many questions are on the AWS Solutions Architect Professional exam?",
    "a": "The SAP-C03 exam has 75 questions in 180 minutes, of which 65 are scored and 10 are unscored. It is scored from 100 to 1000 and 750 passes. Questions are multiple choice (one answer) and multiple response (two or more answers out of five or more options)."
  },
  {
    "q": "What changed from SAP-C02 to SAP-C03?",
    "a": "AWS replaced SAP-C02 with SAP-C03 on November 17, 2026. The new exam has five domains instead of four, adds a domain for operational excellence and automation, and adds generative AI integration, responsible AI controls, post-quantum cryptography and newer services such as Amazon Bedrock, VPC Lattice and AWS Fault Injection Service. Some older topics such as IoT, end user computing and media services were dropped."
  },
  {
    "q": "What is on the SAP-C03 exam?",
    "a": "Five domains: Architecture Design and Implementation Built for the Cloud 25%, Security, Compliance, and Governance 25%, Cost-Optimized Architecture Design 15%, Resilience, Migration, and Business Continuity 15%, and Operational Excellence and Automation 20%. Most questions describe a multi-account or hybrid organization and ask which design meets its constraints best."
  },
  {
    "q": "Is this practice test the same format as the real exam?",
    "a": "Each practice test has 75 questions in 180 minutes with flagging and review, mixing single-answer items with choose-two and choose-three items, weighted to the five SAP-C03 domains. These are original practice questions, not real exam questions. Scores here are percent correct; the real exam reports a scaled score from 100 to 1000, with 750 to pass."
  },
  {
    "q": "Is the AWS Solutions Architect Professional practice free?",
    "a": `It is free to start, with no account needed. The Cloud-Native Design, AI and Hybrid Integration, Networks and Data, and Identity and Encryption drills and Practice Test 1 are free. Premium adds the Governance and Compliance, Cost Optimization, Migration and Resilience, and Operations and Automation drills, Practice Test 2 and full stats for one payment with no subscription. US Premium costs ${usPremiumPriceText()}; local pricing may differ.`
  }
];

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    `AWS Solutions Architect Professional practice test, SAP-C03 practice exam, AWS SAP practice questions, AWS solutions architect professional exam prep ${YEAR}, SAP-C03 questions`,
  alternates: {
    languages: v2LandingAlternates("awssap"),
    canonical: `${siteUrl}/aws-solutions-architect-professional-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/aws-solutions-architect-professional-practice-test`,
    images: [{ url: shareImageUrl("awssap"), width: 1200, height: 630, alt: "Tigertest free AWS Solutions Architect Professional practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("awssap")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free AWS Solutions Architect Professional Practice Tests",
      description,
      url: `${siteUrl}/aws-solutions-architect-professional-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("awssap"),
      featureList: [
        "200 original SAP-C03 practice questions",
        "2 full 75-question practice tests in 180 minutes",
        "8 drills across the five SAP-C03 domains",
        "Choose-two and choose-three items",
        "Practice Test 2 held out of the drills",
        "Feedback with explanations and saved progress",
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
        classFaqJsonLd("awssap"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "Architecture Design and Implementation Built for the Cloud", weight: "25%" },
  { name: "Security, Compliance, and Governance", weight: "25%" },
  { name: "Cost-Optimized Architecture Design", weight: "15%" },
  { name: "Resilience, Migration, and Business Continuity", weight: "15%" },
  { name: "Operational Excellence and Automation", weight: "20%" },
];

export default function AwsSapLandingPage() {
  return (
    <div data-theme="awssap" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <LandingLanguageLink examId="awssap" lang="en" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free AWS Solutions Architect Professional Practice Test {YEAR}
          </h1>
          <ExamLandingHero
            lang="en"
            dashboardHref="/aws-solutions-architect-professional/dashboard?lang=en"
            shortName="AWS SAP"
            subtitle="200 scenario questions weighted to the SAP-C03 exam guide, eight drills and two full practice tests. Free to start, no account needed."
            shots={{ mobile: "/landing/awssap-mobile.png", desktop: "/landing/awssap-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="awssap" />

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
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">Eight Drills</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Cloud-native design, AI and hybrid integration, networks and data, identity and encryption, governance and compliance, cost, migration and resilience, and operations and automation. Questions you miss return for more practice. The drills use Test 1 plus 50 drill-only items; Test 2 stays separate.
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
                Two full 75-question tests in 180 minutes each, like the real exam, with flagging and review. Each mixes single-answer, choose-two and choose-three items across the five SAP-C03 domains. Practice scores are percentages; AWS reports a scaled score with 750 to pass.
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
                The SAP-C03 Exam Domains
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                The SAP-C03 exam guide weights five domains. Each practice test uses 19, 19, 11, 11 and 15 questions from them, in that order. The two largest domains are split into smaller drills by task statement. Read the AWS documentation for the services you meet and build with them alongside these questions.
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
                src={getTigerAsset("awssap", 3)}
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
            How to Study for AWS Solutions Architect Professional
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Find the deciding constraint</h3>
              <p>
                Professional questions often offer several designs that would work. Underline the constraint that decides it, such as the least operational overhead, the lowest cost, a recovery time or a compliance rule, and test each option against it.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Think in many accounts</h3>
              <p>
                Most scenarios span an organization: Organizations and Control Tower, SCPs and RCPs, cross-account roles, central logging and shared networks. Know which control applies at which level.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Learn what SAP-C03 added</h3>
              <p>
                Spend time on the new areas: Amazon Bedrock and RAG designs, responsible AI controls, VPC Lattice, IPv6, post-quantum keys in AWS KMS, Resilience Hub, Fault Injection Service and policy as code.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Practise at full length</h3>
              <p>
                The real exam is three hours. Take each 75-question practice test in one sitting, flag the long scenarios, and read every explanation afterwards, including for the questions you got right.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          AWS Solutions Architect Professional Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{f.q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.a}</p>
            </div>
          ))}
          <ExamClassFaq examId="awssap" />
        </div>
      </div>

      <SampleQuestionsV2 examId="awssap" />

      <ExamRelatedTests examId="awssap" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Start Your AWS Solutions Architect Professional Practice</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 original questions across the five SAP-C03 domains.</p>
          <ExamLandingCTA lang="en" dashboardHref="/aws-solutions-architect-professional/dashboard?lang=en" />
        </div>
      </div>
    </div>
  );
}
