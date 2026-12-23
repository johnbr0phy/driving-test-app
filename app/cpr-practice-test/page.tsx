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
import { examYear } from "@/lib/siteYear";

const YEAR = examYear("cpr");

const siteUrl = SITE_URL;

const title = `Free CPR Practice Test ${YEAR} - AED & First Aid`;
const metaDescription =
  "Free CPR practice tests: 200 questions on adult, child and infant CPR, AED use, choking and first aid under current guidelines. Every answer explained.";
const description =
  "Free CPR practice tests with 200 questions on adult, child and infant CPR, AED use, choking, anaphylaxis and first aid, based on the 2025 resuscitation guidelines. Compression rates, depths and ratios, naloxone, tourniquets, stroke and heart attack signs, with an explanation on every answer.";

export const metadata: Metadata = {
  title,
  description: metaDescription,
  keywords:
    `CPR practice test, CPR test questions and answers, BLS practice test, AED practice questions, first aid practice test, CPR certification exam prep ${YEAR}, free CPR practice test, infant CPR quiz`,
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
        "4 practice tests weighted like the written exam",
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
            text: "Most written exams cover scene safety and the Chain of Survival, adult CPR and AED use, child and infant CPR, choking relief, and basic first aid such as bleeding control, shock, burns, stroke and heart attack recognition, seizures, and heat and cold emergencies. Healthcare BLS exams go deeper on team CPR, bag-mask ventilation and pulse checks; lay rescuer courses spend more time on first aid.",
          },
        },
        {
          "@type": "Question",
          name: "What score do I need to pass?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most training providers require 84 percent or higher on the written portion, which is 21 of 25 questions on a typical 25-question exam. Some first aid only courses use a lower cutoff. Tigertest marks a pass at 84 percent so you practice against the stricter standard.",
          },
        },
        {
          "@type": "Question",
          name: "Does passing a written test get me certified?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Every recognized CPR certification also requires a hands-on skills session where an instructor watches you perform compressions, breaths and AED use on a manikin. The written test is one part of the course. Tigertest prepares you for the written part only and is not affiliated with any training provider.",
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
            text: "Both. The bank follows the 2025 resuscitation guidelines that every provider's course is built on. Lay rescuer items cover hands-only CPR, AED steps, choking and first aid; healthcare-level items cover pulse checks, two-rescuer ratios, advanced airway ventilation rates and team roles. The training sets let you focus on whichever you need.",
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
            Free CPR Practice Test {YEAR}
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
                Four 50-question tests that mix every topic the way a written exam does, with an explanation on every answer that says why the right choice is right and the common wrong pick is wrong.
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
                Every provider&apos;s CPR, AED and first aid course is built on the same guidelines, so the written exams test the same numbers and steps: compression rate and depth, ratios for one and two rescuers, AED pad placement, choking relief by age, and the first aid basics. The practice tests here weight adult CPR and first aid most heavily because that is where exams spend their questions.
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
                100 to 120 compressions a minute. At least 2 inches deep for adults, about 2 inches for children and 1.5 inches for infants. 30 to 2 for a single rescuer at every age and 15 to 2 for two rescuers on a child or infant. Pauses under 10 seconds, switch compressors every 2 minutes. Half the exam is these figures.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">2. Know what changes by age</h3>
              <p>
                Infants get two fingers or two thumbs, a brachial pulse check, back slaps and chest thrusts for choking, and a neutral head position. Children get one or two hands and abdominal thrusts. A lone rescuer calls first for an adult but gives 2 minutes of CPR first for an unwitnessed child or infant collapse with no phone. Exams love these contrasts.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">3. Learn the AED sequence cold</h3>
              <p>
                Turn it on, bare and dry the chest, attach pads upper right and lower left, clear the victim for analysis, shock if advised, and go straight back to compressions for 2 minutes. Know the special cases: water, hair, medication patches, implanted devices, pediatric pads, and oxygen nearby.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-3">4. Drill the first aid recognition items</h3>
              <p>
                FAST for stroke, chewed aspirin for a heart attack with no allergy or bleeding, epinephrine in the outer thigh for anaphylaxis, direct pressure then a tourniquet for severe bleeding, cool water not ice for burns, and nothing by mouth for anyone who is not fully alert. Tigertest tracks your accuracy by topic, so drill the questions you missed, retrain your weakest topic and retake until you clear 90 percent.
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
              Most written exams cover scene safety and the Chain of Survival, adult CPR and AED use, child and infant CPR, choking relief, and basic first aid such as bleeding control, shock, burns, stroke and heart attack recognition, seizures, and heat and cold emergencies. Healthcare BLS exams go deeper on team CPR, bag-mask ventilation and pulse checks; lay rescuer courses spend more time on first aid.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">What score do I need to pass?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Most training providers require 84 percent or higher on the written portion, which is 21 of 25 questions on a typical 25-question exam. Some first aid only courses use a lower cutoff. Tigertest marks a pass at 84 percent so you practice against the stricter standard.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">Does passing a written test get me certified?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              No. Every recognized CPR certification also requires a hands-on skills session where an instructor watches you perform compressions, breaths and AED use on a manikin. The written test is one part of the course. Tigertest prepares you for the written part only and is not affiliated with any training provider.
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
              Both. The bank follows the 2025 resuscitation guidelines that every provider&apos;s course is built on. Lay rescuer items cover hands-only CPR, AED steps, choking and first aid; healthcare-level items cover pulse checks, two-rescuer ratios, advanced airway ventilation rates and team roles. The training sets let you focus on whichever you need.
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
