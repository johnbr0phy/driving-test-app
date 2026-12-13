import type { Metadata } from "next";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { practiceLabel } from "@/lib/practiceLabel";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TEACHES } from "@/components/exam/ExamClassFaq";
import { SampleQuestionCards, quizJsonLd } from "@/components/exam/ExamSampleQuestions";
import { pickTeachSamples } from "@/components/teach/teachSamples";
import { pickTeachSamplesV2 } from "@/components/teach/teachSamplesV2";
import { SampleCardsV2, quizJsonLdV2 } from "@/components/v2/SampleQuestionsV2";
import { loadExamBank } from "@/lib/examBankLoader";
import { getExamQuestions } from "@/lib/examData";
import { EXAM_FACTS } from "@/lib/examFacts";
import { getExamById } from "@/lib/exams";
import { HUB_PAGES_UPDATED_AT } from "@/lib/seoDates";
import { ORGANIZATION_ID } from "@/lib/siteSchema";
import { SITE_URL } from "@/lib/siteUrl";
import { teachPagePath, teachPageTestBySlug, teachPageTests } from "@/lib/teachPages";
import { EXAMS_V2 } from "@/lib/v2/registry";
import type { ExamV2Config, QuestionV2 } from "@/lib/v2/types";
import type { Question } from "@/types";

// One page per test that is usually taught in a class (lib/teachPages.ts).
export const dynamicParams = false;
export const generateStaticParams = () => teachPageTests().map((t) => ({ exam: teachPagePath(t).split("/").pop()! }));

type Params = { params: Promise<{ exam: string }> };

function copy(slug: string) {
  const test = teachPageTestBySlug(slug);
  if (!test) return null;
  const course = TEACHES[test.id];
  // Two tests can share a short name (Security Guard, Ontario's and the US one): the
  // full name keeps their titles apart.
  const shared = teachPageTests().some((t) => t.id !== test.id && t.shortName === test.shortName);
  const label = shared ? test.name.replace(/ Practice Test$/, "") : test.shortName;
  const title = `${label} Practice for Your Class`;
  const description = `Teach ${course}? Make a free Tigertest class for the ${practiceLabel(test.shortName)} practice test: post one link, students join with a name, and you see scores and the topics the class misses.`;
  const v1 = getExamById(test.id);
  const v2 = EXAMS_V2.find((e) => e.id === test.id);
  const topics = v1 ? [...new Set(Object.keys(v1.blueprint).map((k) => v1.categoryLabels[k]).filter(Boolean))] : v2 ? v2.drills.map((d) => d.name) : [];
  // Each answer names this test and its own topics, so the 300+ teach pages do not
  // share one FAQ (the SEO audit's faqBoilerplate).
  const someTopics = topics.length > 3 ? `${topics.slice(0, 3).join(", ")} and the rest` : topics.join(", ");
  const faqs = [
    { q: `Is the ${test.shortName} class free?`, a: `Yes. Classes are free for teachers. A student in your ${test.shortName} class also gets that test's full stats and every step of it at no charge.` },
    { q: `Do my ${test.shortName} students need accounts?`, a: `No. A student opens your class link, types the name you know them by and starts the ${practiceLabel(test.shortName)} practice right away. An account is optional and keeps their progress across devices.` },
    { q: "What do I see as the teacher?", a: `Who practiced and when, each student's ${test.shortName} practice test scores, the topics the class is weakest on${someTopics ? ` (${someTopics})` : ""}, and every question the class answered with how many missed it and which wrong answer they picked.` },
    { q: "Can I use my own questions too?", a: `Yes. You can turn your own class notes, worksheets or old quizzes into a Tigertest quiz and limit it to one class, so only your students can play it alongside the ${test.shortName} practice.` },
  ];
  return { test, course, title, description, faqs, topics, v1, v2 };
}

type Samples = { kind: "v1"; list: Question[] } | { kind: "v2"; exam: ExamV2Config; list: QuestionV2[] };

/** A few real questions from the exam's own bank (components/teach/teachSamples.ts). None when the bank cannot load. */
async function samples(v1: ReturnType<typeof getExamById>, v2: ExamV2Config | undefined): Promise<Samples | null> {
  try {
    if (v1) {
      await loadExamBank({ kind: "v1", exam: v1 });
      const list = pickTeachSamples(v1.id, getExamQuestions(v1.id));
      return list.length > 0 ? { kind: "v1", list } : null;
    }
    if (v2) {
      await loadExamBank({ kind: "v2", exam: v2 });
      const list = pickTeachSamplesV2(v2);
      return list.length > 0 ? { kind: "v2", exam: v2, list } : null;
    }
  } catch {
    // A bank that fails to load leaves the page without samples, as before.
  }
  return null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = copy((await params).exam);
  if (!c) return {};
  const url = `${SITE_URL}${teachPagePath(c.test)}`;
  return {
    title: `${c.title} - Free`,
    description: c.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { title: c.title, description: c.description, url, type: "website", images: [{ url: shareImageUrl(c.test.id), width: 1200, height: 630, alt: c.title }] },
    twitter: { card: "summary_large_image", title: c.title, description: c.description, images: [shareImageUrl(c.test.id)] },
  };
}

export default async function TeachExamPage({ params }: Params) {
  const c = copy((await params).exam);
  if (!c) notFound();
  const { test, course, title, description, faqs, topics, v1, v2 } = c;
  const url = `${SITE_URL}${teachPagePath(test)}`;
  const facts = EXAM_FACTS[test.id];
  const sample = await samples(v1, v2);
  const sampleName = `${test.shortName} questions your class will practice`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, dateModified: HUB_PAGES_UPDATED_AT, inLanguage: "en", isPartOf: { "@id": `${SITE_URL}/#website` }, publisher: { "@id": ORGANIZATION_ID } },
      { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      ...(sample?.kind === "v1" ? [quizJsonLd(url, sampleName, test.name, sample.list)] : []),
      ...(sample?.kind === "v2" ? [quizJsonLdV2(sample.exam.id, url, "questions", sampleName, sample.list)] : []),
    ],
  };
  const steps = [
    { h: "Make the class", p: `Sign in, pick ${test.shortName} and name the class. It takes under a minute.` },
    { h: "Post one link", p: "Put the class link in your LMS, a slide or a group chat. Students join with just the name you know them by." },
    { h: "See what to reteach", p: "Open the class page for scores, who practiced, and the topics and questions the class misses most." },
  ];

  return (
    <div data-theme={test.theme} className="flex-1 bg-white dark:bg-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-6 pt-16 pb-14 md:pt-24 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-dark">For instructors</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">Free {title}</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            {test.questions.toLocaleString("en-US")} {practiceLabel(test.shortName)} practice questions with explanations, set as class practice in a minute. You see every
            student&apos;s progress and what the class keeps missing.
          </p>
          <Link href={`/teach/new?exam=${test.id}`} className="inline-block rounded-full bg-gray-900 dark:bg-white px-8 py-4 text-lg font-semibold text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
            Create a free {test.shortName} class
          </Link>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Or <Link href={test.href} className="underline underline-offset-2">see the {practiceLabel(test.shortName)} practice test</Link> first.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 text-center mb-8">How a class works</h2>
        <ol className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <li key={s.h} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-6">
              <p className="text-sm font-semibold text-brand-dark mb-1">Step {i + 1}</p>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-2">{s.h}</h3>
              <p className="text-gray-600 dark:text-gray-300">{s.p}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">What your students practice</h2>
        {facts && <p className="text-gray-700 dark:text-gray-200 mb-4">{facts.answer}</p>}
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Tigertest&apos;s practice follows {facts?.basedOn ?? "the exam's published outline"}. Students train in short sets where missed questions come back
          until they are mastered, then take full practice tests.
        </p>
        {topics.length > 0 && (
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-1 text-gray-700 dark:text-gray-200 list-disc pl-5">
            {topics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>

      {sample && (
        <section aria-labelledby="class-questions" className="max-w-3xl mx-auto px-6 py-8">
          <h2 id="class-questions" className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-3">
            Sample {sampleName}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            {sample.list.length} of the {test.questions.toLocaleString("en-US")} questions, one from each of {sample.list.length} topics, with the answer explained. Your class
            report shows how many students missed each question and which wrong answer they picked.
          </p>
          {sample.kind === "v1" ? <SampleQuestionCards sample={sample.list} headingLevel={3} /> : <SampleCardsV2 examId={sample.exam.id} sample={sample.list} headingLevel={3} />}
        </section>
      )}

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-8">Questions teachers ask</h2>
        <div className="space-y-6">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-1">{f.q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center">
          <Link href={`/teach/new?exam=${test.id}`} className="inline-block rounded-full bg-brand px-8 py-4 text-lg font-semibold text-white hover:bg-brand-dark">
            Create a free {test.shortName} class
          </Link>
        </p>
        <p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
          <Link href="/teach" className="underline underline-offset-2">How classes work on Tigertest</Link>
        </p>
      </div>
    </div>
  );
}
