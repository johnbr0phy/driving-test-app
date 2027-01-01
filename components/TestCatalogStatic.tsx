import Link from "next/link";
import { groupAnchor, landingIn, searchTestGroups } from "@/lib/testCatalog";
import { catalogName } from "@/components/home/catalogLabels";
import { groupTitlesHU } from "@/components/home/copy/hu";
import { groupTitlesBR } from "@/components/home/copy/ptBR";
import { CountryPills } from "@/components/CountryPills";
import { Region, orderGroupsForRegion, regionOfTest } from "@/lib/region";
import type { Language } from "@/i18n";

/** Links per group before "+N more" sends the rest to /tests. */
const PER_GROUP = 6;

/**
 * The homepage's catalog (Nov 2026): every category as a short list of plain
 * text links, busiest tests first, instead of a card for each of 360 tests.
 * Server-rendered, so every link is crawlable; a group over PER_GROUP links
 * its remainder to that group on /tests, which lists every test as a card.
 * Grouping and order follow TestCatalogGrid; keep the two in step.
 */
export function TestCatalogStatic({
  region,
  localOnly = false,
  lang = "en",
  popularity = {},
}: {
  region: Region;
  localOnly?: boolean;
  lang?: Language;
  /** Questions answered this week per test id, to put the busiest first. */
  popularity?: Record<string, number>;
}) {
  const brazilian = region === "BR" && lang === "pt";
  const headings = lang === "hu" ? groupTitlesHU : brazilian ? groupTitlesBR : undefined;
  // A popular English-only exam must not displace all the available native
  // practice links in the six slots on the Japanese and Korean homepages.
  const native = (region === "JP" && lang === "ja") || (region === "KR" && lang === "ko");
  const local = (t: { id: string }) => regionOfTest(t.id) === region || regionOfTest(t.id) === "GLOBAL";
  const groups = orderGroupsForRegion(
    searchTestGroups("")
      .map((g) => (localOnly ? { ...g, tests: g.tests.filter(local) } : g))
      .filter((g) => g.title !== "Most popular" && g.tests.length > 0),
    region
  );
  return (
    <>
      <div className="mb-8">
        <CountryPills current={region} lang={lang} />
      </div>
      <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
        {groups.map((group) => {
          const tests = [...group.tests].sort((a, b) => {
            if (native) {
              const localFirst = Number(regionOfTest(b.id) === region) - Number(regionOfTest(a.id) === region);
              const languageFirst = Number(b.languages.includes(lang)) - Number(a.languages.includes(lang));
              if (localFirst || languageFirst) return localFirst || languageFirst;
            }
            return (popularity[b.id] ?? 0) - (popularity[a.id] ?? 0);
          });
          const heading = lang === "ja" && group.title === "Japan driving tests"
            ? "運転免許"
            : lang === "ko" && group.title === "IT certifications"
            ? "IT 자격증"
            : lang === "ko" && group.title === "Business and project management"
            ? "경영 및 프로젝트 관리"
            : lang === "ja" && group.title === "IT certifications"
            ? "IT資格"
            : headings?.[group.title] ?? group.title;
          const shown = tests.slice(0, PER_GROUP);
          const more = tests.length - shown.length;
          return (
            <div key={group.title} className="mb-8 break-inside-avoid">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">{heading}</h3>
              <ul className="space-y-1.5">
                {shown.map((t) => (
                  <li key={t.id}>
                    <Link
                      prefetch={false}
                      href={landingIn(t, lang)}
                      className="text-gray-900 dark:text-gray-50 hover:text-brand-dark hover:underline"
                    >
                      {catalogName(t, lang)}
                    </Link>
                  </li>
                ))}
                {more > 0 && (
                  <li>
                    <Link prefetch={false} href={`/tests#${groupAnchor(group.title)}`} className="text-sm font-medium text-brand-dark hover:underline">
                      {lang === "ja" ? `ほか${more}件` : lang === "ko" ? `외 ${more}개 더 보기` : brazilian ? `Ver mais ${more}` : lang === "hu" ? `További ${more} teszt` : `+${more} more`}
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </>
  );
}
