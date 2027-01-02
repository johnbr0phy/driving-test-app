"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Search } from "lucide-react";
import { FLAGS } from "@/components/CountryPills";

export type ReviewedRow = { name: string; path: string; updated: boolean; date: string; source: string; words: string };
export type ReviewedFamily = { name: string; rows: ReviewedRow[] };
export type ReviewedGroup = { key: string; title: string; count: number; families: ReviewedFamily[]; rows: ReviewedRow[] };

const FIRST_ROWS = 20;
const FIRST_COUNTRIES = 8;
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

function Rows({ rows }: { rows: ReviewedRow[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? rows : rows.slice(0, FIRST_ROWS);
  return (
    <>
      <ul>
        {shown.map((row) => (
          <li key={row.path} className="py-2">
            <Link href={row.path} prefetch={false} className="font-medium text-gray-900 hover:underline dark:text-gray-50">
              {row.name}
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {row.updated ? "Updated" : "Reviewed"} {row.date} ·{" "}
              <a href={row.source} rel="noopener noreferrer nofollow" target="_blank" className="underline">
                Official source
              </a>
            </p>
          </li>
        ))}
      </ul>
      {rows.length > shown.length && (
        <button type="button" onClick={() => setAll(true)} className="py-2 text-sm font-semibold text-gray-900 underline dark:text-gray-50">
          Show all {rows.length}
        </button>
      )}
    </>
  );
}

/** One tappable line that opens its tests. They are only rendered once it has been opened. */
function Fold({ label, count, small, children }: { label: React.ReactNode; count: number; small?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center gap-3 text-left text-gray-900 dark:text-gray-50 ${small ? "py-2.5" : "py-4 text-lg font-semibold"}`}
      >
        <span className="min-w-0 flex-1">{label}</span>
        <span className="text-sm font-normal tabular-nums text-gray-500 dark:text-gray-400">{count}</span>
        <ChevronDown aria-hidden className={`h-5 w-5 shrink-0 text-gray-400 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className={small ? "pb-3 pl-4" : "pb-4 pl-4 sm:pl-9"}>{children}</div>}
    </div>
  );
}

/** The marked tests on /reviewed-for-2027: search first, then one line per country. */
export function ReviewedTests({ groups }: { groups: ReviewedGroup[] }) {
  const [query, setQuery] = useState("");
  const [allCountries, setAllCountries] = useState(false);
  const terms = plain(query).split(/\s+/).filter(Boolean);
  const everything = useMemo(
    () =>
      groups.flatMap((g) => [
        ...g.families.flatMap((f) => f.rows.map((row) => ({ ...row, name: `${f.name}: ${row.name}` }))),
        ...g.rows,
      ]).map((row) => ({ row, text: plain(`${row.name} ${row.words}`) })),
    [groups]
  );
  const hits = terms.length ? everything.filter(({ text }) => terms.every((t) => text.includes(t))).map(({ row }) => row) : [];

  return (
    <section className="mt-10" aria-label="Reviewed tests">
      <label className="flex items-center gap-3 rounded-full bg-gray-100 px-5 py-3 focus-within:ring-2 focus-within:ring-gray-400 dark:bg-gray-800">
        <Search aria-hidden className="h-5 w-5 shrink-0 text-gray-500 dark:text-gray-400" />
        <span className="sr-only">Find your test</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find your test"
          className="min-w-0 flex-1 bg-transparent text-base text-gray-900 !outline-none placeholder:text-gray-500 dark:text-gray-50 dark:placeholder:text-gray-400"
        />
      </label>
      {terms.length > 0 ? (
        <div className="mt-4" aria-live="polite">
          {hits.length ? (
            <Rows key={terms.join(" ")} rows={hits} />
          ) : (
            <p className="py-2 text-gray-700 dark:text-gray-200">
              No marked test matches that. It may be one we couldn&apos;t confirm yet, or go by another name.
            </p>
          )}
        </div>
      ) : (
        <div className="mt-4 divide-y divide-gray-200 dark:divide-gray-800">
          {(allCountries ? groups : groups.slice(0, FIRST_COUNTRIES)).map((g) => (
            <Fold
              key={g.key}
              count={g.count}
              label={<><span aria-hidden className="mr-3">{FLAGS[g.key as keyof typeof FLAGS] ?? "🌍"}</span>{g.title}</>}
            >
              {g.families.map((f) => (
                <Fold key={f.name} small count={f.rows.length} label={`${f.name}, by state`}>
                  <Rows rows={f.rows} />
                </Fold>
              ))}
              {g.families.length > 0 && g.rows.length > 0 ? (
                <Fold small count={g.rows.length} label="All other tests">
                  <Rows rows={g.rows} />
                </Fold>
              ) : (
                <Rows rows={g.rows} />
              )}
            </Fold>
          ))}
          {!allCountries && groups.length > FIRST_COUNTRIES && (
            <button type="button" onClick={() => setAllCountries(true)} className="w-full py-4 text-left font-semibold text-gray-900 underline dark:text-gray-50">
              Show {groups.length - FIRST_COUNTRIES} more countries
            </button>
          )}
        </div>
      )}
    </section>
  );
}
