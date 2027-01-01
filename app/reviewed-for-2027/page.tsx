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
        <h1 className="mb-6 text-3xl font-bold sm:text-4xl">{title}</h1>
        <div className="space-y-4">
          <p className={p}>
            Exam rules change, so we check our tests against what each exam&apos;s owner publishes: the handbook, outline, law or
            notice. We compare the number of questions, the time, the pass mark and the topics, and fix what differs.
          </p>
          <p className={p}>
            The {marked.length.toLocaleString("en-US")} test pages below match their official source and carry the 2027 mark. &quot;Updated&quot; means we
            changed questions or details to match it. A mark comes off when a test is edited, until we check it again.
          </p>
          <p className={p}>
            A test that is not listed has no mark. We checked {unconfirmed} more tests, but their owners do not publish every detail
            or their pages could not be read, and we would rather leave the mark off than guess. Always check dates, fees and rules with the exam&apos;s owner before you book.
          </p>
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
