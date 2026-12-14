import { ExternalLink } from "lucide-react";
import { practiceLabel } from "@/lib/practiceLabel";
import { EXAM_COSTS_CHECKED, EXAM_FACTS, examCostRows } from "@/lib/examFacts";
import { landingUpdatedAt } from "@/lib/landingDates";
import { getCatalogEntry } from "@/lib/testCatalog";
import { examFreeCounts, freeCountsSentence } from "@/lib/examFreeCounts";
import { ORGANIZATION_ID } from "@/lib/siteSchema";
import { isRegion, regionInfo, regionOfTest } from "@/lib/region";
import { SITE_URL } from "@/lib/siteUrl";
import { isChildPath } from "@/lib/privacyRegion";

// EXAM_FACTS are English, written in the exam's country's English: en-GB for
// the UK, en-IN for India, and "en-<country>" where the country's homepage is
// in another language (en-DE).
function factsLocale(examId: string): string {
  const r = regionOfTest(examId);
  if (!isRegion(r)) return "en-US";
  const info = regionInfo(r);
  return info.lang === "en" ? info.locale : `en-${r}`;
}

const siteUrl = SITE_URL;

/** "2026-10-12" -> "October 2026", in UTC so the server's zone never shifts the month. */
function monthYear(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

// "At a glance" block under an exam landing's hero: a plain answer about the
// real exam, a facts table, and a dated "based on" line with the official
// source. This is the passage AI answer engines lift, so it states the exam's
// facts before anything about Tigertest. Also emits a WebPage node with
// dateModified, which the landing's own JSON-LD graph does not carry.
export function ExamFacts({ examId }: { examId: string }) {
  const facts = EXAM_FACTS[examId];
  const test = getCatalogEntry(examId);
  if (!facts || !test) return null;

  const costRows = examCostRows(examId);
  const url = `${siteUrl}${test.href}`;
  const locale = factsLocale(examId);
  // A v1 exam with Premium steps says exactly what is free (lib/examFreeCounts.ts).
  const counts = test.pricing ? examFreeCounts(examId) : null;
  const base =
    facts.tigertest ??
    `Tigertest has ${test.questions.toLocaleString("en-US")} ${practiceLabel(test.shortName)} practice questions with explanations${
      counts ? "" : test.pricing ? ", free to start with no account required" : ", all free with no account required"
    }.`;
  const tigertest = counts ? `${base} ${freeCountsSentence(counts)}` : base;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    // Catalog names already say "Practice Test" ("CNA Practice Test").
    name: test.name,
    description: facts.answer,
    dateModified: landingUpdatedAt(examId),
    inLanguage: locale,
    isPartOf: { "@id": `${siteUrl}/#website` },
    publisher: { "@id": ORGANIZATION_ID },
    ...(facts.source ? { citation: facts.source.url } : {}),
  };

  return (
    <section aria-labelledby="exam-facts" className="max-w-4xl mx-auto px-6 pt-8 md:pt-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 md:p-8">
        <h2 id="exam-facts" className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
          The {test.shortName} exam at a glance
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-200 mb-3">{facts.answer}</p>
        <p className="text-gray-600 dark:text-gray-300 mb-6">{tigertest}
          {test.pricing && !isChildPath(test.href) && " Premium includes Last-Minute Prep with 10, 20 or 30 questions based on your mistakes."}
        </p>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-gray-200 dark:border-gray-800">
          {facts.rows.map((row) => (
            <div key={row.label} className="flex justify-between gap-4 py-3 border-b border-gray-200 dark:border-gray-800">
              <dt className="max-w-[50%] text-gray-500 dark:text-gray-400">{row.label}</dt>
              <dd className="min-w-0 text-right font-medium [overflow-wrap:anywhere] text-gray-900 dark:text-gray-50">{row.value}</dd>
            </div>
          ))}
        </dl>
        {costRows.length > 0 && (
          <dl className="border-b border-gray-200 dark:border-gray-800">
            {costRows.map((row) => (
              <div key={row.label} className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6 py-3 border-t border-gray-200 dark:border-gray-800 first:border-t-0">
                <dt className="shrink-0 text-gray-500 dark:text-gray-400">{row.label}</dt>
                <dd className="min-w-0 sm:text-right font-medium text-gray-900 dark:text-gray-50">
                  {row.value}{" "}
                  <a href={row.url} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-sm font-normal text-brand-dark underline underline-offset-2">
                    official source
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        )}
        {costRows.length > 0 && <p className="pt-2 text-xs text-gray-500 dark:text-gray-400">Fee and retake rules checked on {EXAM_COSTS_CHECKED}.</p>}
        <p className="mt-5 text-sm text-gray-500 dark:text-gray-400">
          Updated <time dateTime={landingUpdatedAt(examId)}>{monthYear(landingUpdatedAt(examId), locale)}</time> by the
          Tigertest team. Practice questions follow {facts.basedOn}. Exam rules change, so confirm current details
          {facts.source ? (
            <>
              {" "}with{" "}
              <a
                href={facts.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-dark underline underline-offset-2 hover:decoration-2 [overflow-wrap:anywhere]"
              >
                {facts.source.name}
                <ExternalLink className="ml-0.5 inline h-3 w-3 align-baseline" aria-hidden="true" />
              </a>
              .
            </>
          ) : (
            " with your state or testing provider."
          )}
        </p>
      </div>
    </section>
  );
}
