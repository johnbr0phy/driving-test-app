import type { Metadata } from "next";
import Link from "next/link";
import { practiceReviews, reviewAudit } from "@/lib/practiceReviewBuild";
import reviews from "@/lib/practiceReviews.json";
import { SITE_URL } from "@/lib/siteUrl";

// Opened by the green pill on the homepages and exam pages (components/reviewPill.ts).
// Built once per deploy from the same records as the pills themselves.
export const dynamic = "force-static";

const title = "How we keep tests up to date for 2027";
const description = "Every Tigertest practice test that carries the 2027 mark, with the date we checked it and the official source we checked it against.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Tigertest` },
  description,
  alternates: { canonical: `${SITE_URL}/reviewed-for-2027` },
  robots: { index: false, follow: true },
};

const p = "text-gray-700 dark:text-gray-200 leading-relaxed";
const day = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

export default function ReviewedFor2027Page() {
  const labels: Record<string, string> = JSON.parse(practiceReviews());
  const audit = reviewAudit();
  const names = new Map(audit.map((row) => [row.exam, row.name]));
  const unconfirmed = audit.filter((row) => row.review === "source blocked").length;
  const marked = reviews
    .filter((row) => labels[`${row.exam}:${row.lang}`])
    .map((row) => ({ ...row, name: names.get(row.exam) ?? row.exam, updated: labels[`${row.exam}:${row.lang}`] === "updated" }))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));

  return (
    <div className="flex-1 bg-white dark:bg-gray-900 py-12 px-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold sm:text-4xl">Happy New Year! 🎉</h1>
        <div className="space-y-4">
          <p className={p}>
            Exam rules often change in January, and nobody wants to study last year&apos;s version. So we spent the holidays going
            back through our tests.
          </p>
          <p className={p}>
            For each one, we looked up what the people who run the exam say today: how many questions, how long you get, what you
            need to pass and what&apos;s covered. Where something had changed, we fixed it.
          </p>
          <p className={p}>
            <strong className="font-semibold text-gray-900 dark:text-gray-50">
              The {marked.length.toLocaleString("en-US")} test pages below match their official source for 2027.
            </strong>{" "}
            If one says &quot;Updated&quot;, we found something to fix, and fixed it.
          </p>
          <p className={p}>
            Another {unconfirmed} tests don&apos;t have a mark yet. Some official websites wouldn&apos;t open, and some don&apos;t
            publish all the details. We&apos;d rather tell you that than guess.
          </p>
          <p className={p}>
            One favor: before you book, check the date, fee and rules with the exam&apos;s owner. They always have the final say.
          </p>
          <p className={p}>Good luck this year. You&apos;ve got this!</p>
          <p className="font-semibold text-gray-900 dark:text-gray-50">John @ Tigertest</p>
        </div>
        <ul className="mt-8 divide-y divide-gray-200 dark:divide-gray-800">
          {marked.map((row) => (
            <li key={`${row.exam}:${row.lang}`} className="py-3">
              <Link href={row.path} prefetch={false} className="font-medium text-gray-900 hover:underline dark:text-gray-50">
                {row.name}
              </Link>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {row.updated ? "Updated" : "Reviewed"} {day(row.reviewed)} ·{" "}
                <a href={row.source} rel="noopener noreferrer nofollow" target="_blank" className="underline">
                  Official source
                </a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
