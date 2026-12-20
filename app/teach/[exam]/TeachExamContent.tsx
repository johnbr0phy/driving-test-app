"use client";

import Link from "next/link";
import { useTranslation } from "@/contexts/LanguageContext";
import { teachExamCopy, type TeachExam } from "@/i18n/teachExam";

export function TeachSampleAnswer() {
  const { language, t } = useTranslation();
  return language === "en" ? "Answer" : t("stats.correctAnswer");
}

export function TeachExamContent({ exam, children }: { exam: TeachExam; children: React.ReactNode }) {
  const { language } = useTranslation();
  const c = teachExamCopy(language, exam);
  const { topics, facts } = exam;

  return (
    <>
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-6 pt-16 pb-14 md:pt-24 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-dark">{c.badge}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">{c.title}</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            {c.intro}
          </p>
          <Link href={`/teach/new?exam=${exam.id}`} className="inline-block rounded-full bg-gray-900 dark:bg-white px-8 py-4 text-lg font-semibold text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
            {c.create}
          </Link>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            <Link href={exam.href} className="underline underline-offset-2">{c.preview}</Link>
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 text-center mb-8">{c.how}</h2>
        <ol className="grid md:grid-cols-3 gap-6">
          {c.steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-6">
              <p className="text-sm font-semibold text-brand-dark mb-1">{c.step(i + 1)}</p>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-2">{s.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">{c.what}</h2>
        {facts && <p lang="en" className="text-gray-700 dark:text-gray-200 mb-4">{facts.answer}</p>}
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          {c.study}
        </p>
        {topics.length > 0 && (
          <ul lang="en" className="grid sm:grid-cols-2 gap-x-8 gap-y-1 text-gray-700 dark:text-gray-200 list-disc pl-5">
            {topics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>

      {exam.sampleCount > 0 && (
        <section aria-labelledby="class-questions" className="max-w-3xl mx-auto px-6 py-8">
          <h2 id="class-questions" className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-3">
            {c.samples}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            {c.explain}
          </p>
          {children}
        </section>
      )}

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-8">{c.faqTitle}</h2>
        <div className="space-y-6">
          {c.faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-1">{f.q}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center">
          <Link href={`/teach/new?exam=${exam.id}`} className="inline-block rounded-full bg-brand px-8 py-4 text-lg font-semibold text-white hover:bg-brand-dark">
            {c.create}
          </Link>
        </p>
        <p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
          <Link href="/teach" className="underline underline-offset-2">{c.about}</Link>
        </p>
      </div>
    </>
  );
}
