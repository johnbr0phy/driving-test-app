import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { CONCEALED_CARRY_HUB as hub } from "@/lib/examHubs";
import { EXAM_FACTS } from "@/lib/examFacts";
import { getCatalogEntry } from "@/lib/testCatalog";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/lib/siteSchema";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { SITE_URL } from "@/lib/siteUrl";
import { SITE_YEAR } from "@/lib/siteYear";

const YEAR = SITE_YEAR;

// Hub landing for generic carry searches ("concealed carry test", "CCW practice
// test", "carry permit test"). It links to each state's own carry landing; the
// facts table comes from lib/examHubs.ts, which takes every figure from that
// exam's EXAM_FACTS entry. See docs/claude/seo.md ("Hub landings").

const url = `${SITE_URL}${hub.path}`;
const title = `Free Concealed Carry Practice Test ${YEAR} - CCW Permit Test by State`;
const h1 = `Free Concealed Carry Practice Test ${YEAR}`;
const description =
  "Concealed carry practice tests for Texas, California, Illinois, New Jersey, Massachusetts and New York, with each state's official course and test rules. Start free.";
const states = hub.rows.map((r) => r.state);
const stateList = new Intl.ListFormat("en-US", { style: "long", type: "conjunction" }).format(states);
const answer = `A written test is required for a concealed carry permit only in some states. Texas, California, Massachusetts and New York give a written exam as part of the required carry course; Illinois and New Jersey set no statewide written exam, and their scored test is on the range. Each state sets its own course, pass mark and shooting test, so pick your state below.`;

const faqs = [
  {
    q: "Is there a written test for a concealed carry permit?",
    a: "Only in some states. Texas, California, Massachusetts and New York give a written exam as part of the required training. Illinois and New Jersey set no statewide written exam: instructors may give their own, and the test the State sets is the live-fire qualification. Rules differ in every state, so check your state's official site.",
  },
  {
    q: "What score do I need to pass the concealed carry written test?",
    a: "It depends on the state. Texas requires 70 percent on the written exam and 70 percent on the shooting demonstration. New York sets a minimum of 80 percent. The Massachusetts State Police proposed regulation sets 70 or higher. California sets no statewide pass mark, so each course sets its own. Illinois and New Jersey set no written pass mark; their range tests need 70 percent and 80 percent of shots on target.",
  },
  {
    q: "How long is a concealed carry class?",
    a: "California requires at least 16 hours for a new license and at least 8 hours for a renewal. Illinois requires 16 hours of classroom and range training, and 3 hours to renew. New York requires 16 hours in the classroom and 2 hours of live-fire training. The Texas classroom course runs 4 to 6 hours, plus range instruction.",
  },
  {
    q: "My state is not listed. What should I do?",
    a: `Tigertest has carry practice tests for ${stateList} so far. Check your state's official site, usually the state police, attorney general or department of public safety, to see whether a permit needs a course or a written test there.`,
  },
  {
    q: "Are these the real exam questions, and is this legal advice?",
    a: "No to both. Every question is written by Tigertest from each state's statutes and official training material, so it covers the same subjects without copying any exam. Tigertest is not affiliated with any state agency, and the practice is study help, not legal advice. Carry laws change, so confirm current rules on your state's official site.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "concealed carry practice test, concealed carry test, CCW practice test, CCW test, carry permit test, concealed carry permit test, concealed carry class test, license to carry test, concealed carry written test",
  alternates: { canonical: url },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url,
    images: [{ url: shareImageUrl("concealed-carry"), width: 1200, height: 630, alt: "Tigertest concealed carry practice tests by state" }],
    siteName: "Tigertest",
    type: "website",
  },
  twitter: { card: "summary_large_image", images: [shareImageUrl("concealed-carry")], title, description },
};

export default function ConcealedCarryHubPage() {
  const tests = hub.rows.map((row) => ({ row, test: getCatalogEntry(row.examId)!, facts: EXAM_FACTS[row.examId] }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: h1,
        description: answer,
        dateModified: hub.updatedAt,
        inLanguage: "en-US",
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        citation: tests.flatMap(({ facts }) => (facts?.source ? [facts.source.url] : [])),
        mainEntity: { "@id": `${url}#states` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#states`,
        name: "Concealed carry practice tests by state",
        numberOfItems: tests.length,
        itemListElement: tests.map(({ test }, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: test.name,
          url: `${SITE_URL}${test.href}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div data-theme={hub.theme} className="flex-1 bg-white dark:bg-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-16 md:pt-24 md:pb-20 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 tracking-tight">{h1}</h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Practice for the written test in your state&apos;s carry permit course, with an explanation on every question. Free to start, no account needed.
          </p>
          <a
            href="#states"
            className="inline-flex items-center justify-center bg-brand text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-brand-hover transition-colors"
          >
            Pick your state
          </a>
        </div>
      </div>

      {/* Plain answer and the state table */}
      <section aria-labelledby="carry-facts" className="max-w-5xl mx-auto px-6 pt-4 md:pt-8">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 md:p-8">
          <h2 id="carry-facts" className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
            Is there a written test for a concealed carry permit?
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-200 mb-6">{answer}</p>

          <div id="states" className="scroll-mt-24 overflow-x-auto -mx-2">
            <table className="w-full min-w-[720px] text-left text-sm border-collapse">
              <caption className="sr-only">Concealed carry course and test rules by state</caption>
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400">
                  <th scope="col" className="px-2 py-3 font-medium">State and permit</th>
                  <th scope="col" className="px-2 py-3 font-medium">Written test</th>
                  <th scope="col" className="px-2 py-3 font-medium">Course</th>
                  <th scope="col" className="px-2 py-3 font-medium">Written pass mark</th>
                  <th scope="col" className="px-2 py-3 font-medium">Shooting test</th>
                  <th scope="col" className="px-2 py-3 font-medium">Practice</th>
                </tr>
              </thead>
              <tbody className="text-gray-700 dark:text-gray-200 align-top">
                {tests.map(({ row, test }) => (
                  <tr key={row.examId} className="border-b border-gray-200 dark:border-gray-800">
                    <th scope="row" className="px-2 py-3 font-normal">
                      <span className="block font-semibold text-gray-900 dark:text-gray-50">{row.state}</span>
                      <span className="block text-gray-500 dark:text-gray-400">{row.permit}</span>
                    </th>
                    <td className="px-2 py-3">
                      {row.written}
                      {row.questions && <span className="block text-gray-500 dark:text-gray-400">{row.questions}</span>}
                    </td>
                    <td className="px-2 py-3">{row.course}</td>
                    <td className="px-2 py-3">{row.writtenPass}</td>
                    <td className="px-2 py-3">{row.range}</td>
                    <td className="px-2 py-3">
                      <Link href={test.href} className="font-medium text-brand-dark underline underline-offset-2 hover:decoration-2">
                        {test.shortName} practice test
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-sm text-gray-500 dark:text-gray-400">
            Based on official sources, checked {hub.checked}: each state&apos;s statute and the state police or attorney general pages
            linked below. A blank cell means those sources give no figure for it. Rules change, so confirm on your
            state&apos;s official site.
          </p>
          <ul className="mt-3 flex flex-col gap-1 text-sm">
            {tests.map(({ row, facts }) =>
              facts?.source ? (
                <li key={row.examId}>
                  <a href={facts.source.url} target="_blank" rel="noopener noreferrer" className="text-brand-dark underline underline-offset-2 hover:decoration-2">
                    {facts.source.name}
                    <ExternalLink className="ml-0.5 inline h-3 w-3 align-baseline" aria-hidden="true" />
                  </a>
                </li>
              ) : null
            )}
          </ul>
        </div>
      </section>

      {/* One card per state */}
      <section aria-labelledby="pick-state" className="max-w-5xl mx-auto px-6 py-16 md:py-20">
        <h2 id="pick-state" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-4">
          Pick your state&apos;s carry practice test
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 text-center max-w-2xl mx-auto mb-10">
          Each test follows that state&apos;s own course topics and law, with topic training sets, full practice tests and an
          explanation on every question. Free to start, no account needed.
        </p>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tests.map(({ row, test }) => (
            <li key={row.examId}>
              <Link
                href={test.href}
                className="block h-full rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 hover:border-brand hover:shadow-sm transition-colors"
              >
                <span className="block font-semibold text-gray-900 dark:text-gray-50">{test.name}</span>
                <span className="block text-sm text-gray-500 dark:text-gray-400 mt-1">{row.permit}</span>
                <span className="block text-sm text-gray-600 dark:text-gray-300 mt-2">{test.questions} practice questions</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <div className="bg-gray-50 dark:bg-gray-950 py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-12">
            Concealed Carry Test Frequently Asked Questions
          </h2>
          <div className="space-y-8">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{f.q}</h3>
                <p className="text-gray-600 dark:text-gray-300">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cluster links */}
      <section aria-labelledby="carry-cluster" className="max-w-5xl mx-auto px-6 py-12 md:py-16 text-center">
        <h2 id="carry-cluster" className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-6">
          Carry practice tests on Tigertest
        </h2>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {tests.map(({ row, test }) => (
            <li key={row.examId}>
              <Link href={test.href} className="text-brand-dark underline underline-offset-2">
                {test.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/tests" className="text-brand-dark font-medium hover:underline">
            See every practice test
          </Link>
        </p>
      </section>
    </div>
  );
}
