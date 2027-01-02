import type { Metadata } from "next";
import { REVIEW_PILL } from "@/components/reviewPill";
import { ReviewedTests, type ReviewedGroup, type ReviewedRow } from "@/components/reviews/ReviewedTests";
import { practiceReviews, reviewAudit } from "@/lib/practiceReviewBuild";
import reviews from "@/lib/practiceReviews.json";
import { REGIONS, regionOfTest } from "@/lib/region";
import { SITE_URL } from "@/lib/siteUrl";
import { TEST_CATALOG } from "@/lib/testCatalog";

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

const languages = new Intl.DisplayNames(["en"], { type: "language" });
/** "/cna-practice-test/new-york" and "/new-york-dmv-practice-test" both give "New York". */
const stateName = (path: string) =>
  path.split("/").pop()!.replace(/-dmv-practice-test$/, "").split("-").map((w) => (w === "of" ? w : w[0].toUpperCase() + w.slice(1))).join(" ");

export default function ReviewedFor2027Page() {
  const labels: Record<string, string> = JSON.parse(practiceReviews());
  const audit = reviewAudit();
  const names = new Map(audit.map((row) => [row.exam, row.name]));
  const unconfirmed = audit.filter((row) => row.review === "source blocked").length;
  const catalog = new Map(TEST_CATALOG.map((test) => [test.id, test]));
  const marked = reviews.filter((row) => labels[`${row.exam}:${row.lang}`]);

  // State versions (insurance-fl) fold under their exam; everything else is listed by name.
  const places = [...REGIONS.map(({ code, name }) => ({ key: code as string, title: name })), { key: "GLOBAL", title: "Used worldwide" }];
  const groups: ReviewedGroup[] = places.map((place) => ({ ...place, count: 0, families: [], rows: [] }));
  for (const row of marked) {
    const family = catalog.has(row.exam) ? undefined : catalog.get(row.exam.split("-")[0]);
    const name = names.get(row.exam) ?? catalog.get(row.exam)?.name ?? row.exam;
    const item: ReviewedRow = {
      name: family ? stateName(row.path) : name + (row.lang === "en" ? "" : ` (${languages.of(row.lang)})`),
      path: row.path,
      updated: labels[`${row.exam}:${row.lang}`] === "updated",
      date: day(row.reviewed),
      source: row.source,
      words: family ? "" : [catalog.get(row.exam)?.name, catalog.get(row.exam)?.shortName].filter(Boolean).join(" "),
    };
    const group = groups.find((g) => g.key === (family ? "US" : regionOfTest(row.exam)))!;
    group.count += 1;
    if (!family) group.rows.push(item);
    else {
      const title = family.name.replace(/ Practice Test$/, "");
      const fold = group.families.find((f) => f.name === title);
      if (fold) fold.rows.push(item);
      else group.families.push({ name: title, rows: [item] });
    }
  }
  const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, "en");
  for (const group of groups) {
    group.rows.sort(byName);
    group.families.sort(byName).forEach((f) => f.rows.sort(byName));
  }
  const listed = groups.filter((g) => g.count > 0).sort((a, b) => b.count - a.count);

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
          <figure className="rounded-2xl bg-gray-100 p-5 dark:bg-gray-800">
            <figcaption className="text-sm text-gray-600 dark:text-gray-300">Look for the green mark at the top of a test&apos;s page:</figcaption>
            <div aria-hidden className="mt-3 rounded-xl bg-white p-5 dark:bg-gray-950">
              <span className={REVIEW_PILL}>✓ Reviewed for 2027 ›</span>
              <p className="mt-3 text-xl font-bold text-gray-900 dark:text-gray-50">Your practice test</p>
            </div>
          </figure>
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
        <ReviewedTests groups={listed} />
      </div>
    </div>
  );
}
