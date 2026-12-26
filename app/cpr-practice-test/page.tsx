import "@/lib/banks/cpr";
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

const title = "Free CPR Practice Test 2027 - AED & First Aid";
const metaDescription =
  "Free CPR practice tests: 200 questions on adult, child and infant CPR, AED use, choking and first aid under current guidelines. Every answer explained.";
const description =
  "Free CPR practice tests with 200 questions on adult, child and infant CPR, AED use, choking, anaphylaxis and first aid, based on the 2025 resuscitation guidelines. Compression rates, depths and ratios, naloxone, tourniquets, stroke and heart attack signs, with an explanation on every answer.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    "CPR practice test, CPR test questions and answers, BLS practice test, AED practice questions, first aid practice test, CPR certification exam prep 2027, free CPR practice test, infant CPR quiz",
  alternates: {
    canonical: `${siteUrl}/cpr-practice-test`,
  },
  openGraph: {
    title,
    description: metaDescription,
    url: `${siteUrl}/cpr-practice-test`,
    images: [{ url: shareImageUrl("cpr"), width: 1200, height: 630, alt: "Tigertest free CPR practice test" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImageUrl("cpr")],
    title,
    description: metaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Tigertest - Free CPR, AED and First Aid Practice Tests",
      description,
      url: `${siteUrl}/cpr-practice-test`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: examOffers("cpr"),
      featureList: [
        "200 CPR, AED and first aid practice questions",
        "4 practice tests with 50 questions each",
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
          name: "What is on the CPR written exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tigertest covers scene safety, the Chain of Survival, adult, child and infant CPR, AED use, choking and first aid. Check your course outline to see which topics your provider assesses.",
          },
        },
        {
          "@type": "Question",
          name: "What score do I need to pass?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tigertest uses 84% (42 out of 50) for each practice test. The American Heart Association makes the Heartsaver written exam optional. If you take it, you need at least 84%. Check whether your employer requires the exam.",
          },
        },
        {
          "@type": "Question",
          name: "Does passing a written test get me certified?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. To earn an American Heart Association Heartsaver course completion card, you must complete the course and pass its hands-on skills tests. Tigertest provides written practice only.",
          },
        },
        {
          "@type": "Question",
          name: "How long is a CPR certification valid?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Certification cards from the major providers are typically valid for two years. Workplaces and licensing boards may require renewal sooner, so check the rules that apply to your job or program.",
          },
        },
        {
          "@type": "Question",
          name: "Is this practice test for healthcare BLS or for lay rescuer CPR?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Both. Practice CPR, AED use, choking and first aid for lay rescuers, or focus on healthcare topics such as pulse checks, two-rescuer CPR and team roles. Follow the instructions for your own course.",
          },
        },
        classFaqJsonLd("cpr"),
      ],
    },
  ],
};

const contentAreas = [
  { name: "Basics & Chain of Survival", weight: "16%" },
  { name: "Adult CPR & AED", weight: "24%" },
  { name: "Child & Infant CPR", weight: "20%" },
  { name: "Choking & Breathing Emergencies", weight: "12%" },
  { name: "First Aid", weight: "28%" },
];

export default function CprLandingPage() {
  return (
    <div data-theme="cpr" className="flex-1 bg-white dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">
            Free CPR Practice Test 2027
          </h1>
          <ExamLandingHero
            dashboardHref="/cpr/dashboard"
            shortName="CPR"
            subtitle="200 questions on adult, child and infant CPR, AED use and first aid. Free to start, no account needed."
            shots={{ mobile: "/landing/cpr-mobile.png", desktop: "/landing/cpr-desktop.png" }}
          />
        </div>
      </div>

      <ExamFacts examId="cpr" />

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
                Five training sets, one per topic area, from Basics &amp; Chain of Survival to Choking &amp; Breathing Emergencies. Master a topic, then take a test. Questions you miss come back until you have mastered them.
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
                Each of the four practice tests has 50 questions across all five topics. After each answer, read the explanation to see why the correct choice fits the situation.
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
                Built on the 2025 Resuscitation Guidelines
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                The percentages below show how Tigertest divides each practice test. Adult CPR and AED use account for 12 questions and first aid for 14. Your course may use a different mix.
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
                src={getTigerAsset("cpr", 3)}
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
            How to Pass the CPR Written Exam
          </h2>
          <div className="space-y-8 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">1. Memorize the numbers</h3>
              <p>
                Review the target compression rate and depth for each age group. Practice identifying when the ratio of compressions to breaths changes with the number of trained rescuers.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Know what changes by age</h3>
              <p>
                For infant CPR, the 2025 American Heart Association guidelines recommend the heel of one hand or two thumbs with both hands encircling the chest.
              </p>
              <p className="mt-3">
                For severe choking, call emergency services right away. While the infant or child is responsive, give five back blows, then five chest thrusts with the heel of one hand for an infant or five abdominal thrusts for a child. Repeat until the object comes out or the person becomes unresponsive. If they become unresponsive, start CPR with chest compressions.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Practice the AED sequence</h3>
              <p>
                Practice following the prompts on an AED trainer. Review the pad diagrams for adults and children and when to stand clear for rhythm analysis or a shock.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Drill the first aid recognition items</h3>
              <p>
                Practice recognizing signs of stroke, heart attack, severe bleeding and anaphylaxis. For each scenario, review when to call emergency services and which actions your course teaches you to take while help is on the way.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
          CPR Exam Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What is on the CPR written exam?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Tigertest covers scene safety, the Chain of Survival, adult, child and infant CPR, AED use, choking and first aid. Check your course outline to see which topics your provider assesses.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What score do I need to pass?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Tigertest uses 84% (42 out of 50) for each practice test. The American Heart Association makes the Heartsaver written exam optional. If you take it, you need at least 84%. Check whether your employer requires the exam.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Does passing a written test get me certified?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              No. To earn an American Heart Association Heartsaver course completion card, you must complete the course and pass its hands-on skills tests. Tigertest provides written practice only.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">How long is a CPR certification valid?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Certification cards from the major providers are typically valid for two years. Workplaces and licensing boards may require renewal sooner, so check the rules that apply to your job or program.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Is this practice test for healthcare BLS or for lay rescuer CPR?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Both. Practice CPR, AED use, choking and first aid for lay rescuers, or focus on healthcare topics such as pulse checks, two-rescuer CPR and team roles. Follow the instructions for your own course.
            </p>
          </div>
          <ExamClassFaq examId="cpr" />
        </div>
      </div>

      <ExamSampleQuestions examId="cpr" />

      <ExamRelatedTests examId="cpr" />

      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-6">Ready to Pass Your CPR Exam?</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Start for free. No account required. 200 questions on CPR, AED and first aid.</p>
          <ExamLandingCTA dashboardHref="/cpr/dashboard" />
        </div>
      </div>
    </div>
  );
}
