import type { Metadata } from "next";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { practiceLabel } from "@/lib/practiceLabel";
import { teachExamCopy, type TeachExam } from "@/i18n/teachExam";
import { TeachExamContent, TeachSampleAnswer } from "./TeachExamContent";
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
  return { test, label, title, description, topics, v1, v2 };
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
  const { test, label, title, description, topics, v1, v2 } = c;
  const url = `${SITE_URL}${teachPagePath(test)}`;
  const facts = EXAM_FACTS[test.id];
  const sample = await samples(v1, v2);
  const sampleName = `${test.shortName} questions your class will practice`;
  // Keep the banks on the server. Only the small, serializable display fields
  // and the already-rendered public sample cards cross the client boundary.
  const exam: TeachExam = {
    id: test.id,
    href: test.href,
    name: test.shortName,
    label,
    questions: test.questions,
    topics,
    sampleCount: sample?.list.length ?? 0,
    facts: facts && { answer: facts.answer, basedOn: facts.basedOn },
  };
  const { faqs } = teachExamCopy("en", exam);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, dateModified: HUB_PAGES_UPDATED_AT, inLanguage: "en", isPartOf: { "@id": `${SITE_URL}/#website` }, publisher: { "@id": ORGANIZATION_ID } },
      { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      ...(sample?.kind === "v1" ? [quizJsonLd(url, sampleName, test.name, sample.list)] : []),
      ...(sample?.kind === "v2" ? [quizJsonLdV2(sample.exam.id, url, "questions", sampleName, sample.list)] : []),
    ],
  };
  return (
    <div data-theme={test.theme} className="flex-1 bg-white dark:bg-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TeachExamContent exam={exam}>
        {sample?.kind === "v1" && <SampleQuestionCards sample={sample.list} headingLevel={3} answerLabel={<TeachSampleAnswer />} />}
        {sample?.kind === "v2" && <SampleCardsV2 examId={sample.exam.id} sample={sample.list} headingLevel={3} answerLabel={<TeachSampleAnswer />} />}
      </TeachExamContent>
    </div>
  );
}
