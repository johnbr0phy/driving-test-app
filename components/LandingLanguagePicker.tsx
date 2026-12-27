import Link from "next/link";
import { ChevronDown, Languages } from "lucide-react";
import { TEST_LANGUAGES, type TestLanguage } from "@/i18n";
import { createTestT } from "@/i18n/testOnly";

export type LandingPaths = Partial<Record<TestLanguage, string>>;

// Called from server-rendered exam pages and the shared header. Only the
// national DMV page changes language in place instead of following a URL.
export function landingLanguagePicker(
  lang: TestLanguage,
  paths: LandingPaths,
  select?: (code: TestLanguage) => void,
) {
  const options = TEST_LANGUAGES.filter(l => paths[l.code]);
  const current = options.find(l => l.code === lang);
  if (!current || options.length < 2) return null;
  const prompt = createTestT(lang)("languageChoice.questionsIn");
  const style = "flex min-h-11 items-center justify-center rounded-lg px-2 font-medium hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-brand dark:hover:bg-gray-800";
  return (
    <details key={`${lang}:${paths[lang]}`} lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="group relative mx-auto w-full max-w-sm px-4 pt-3 text-sm text-gray-800 dark:text-gray-100">
      <summary className="mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center justify-center gap-2 rounded-lg px-3 hover:bg-white/60 focus-visible:ring-2 focus-visible:ring-brand dark:hover:bg-gray-800 [&::-webkit-details-marker]:hidden">
        <Languages size={17} aria-hidden />
        <span>{prompt} <strong aria-current="page" className="font-semibold">{current.label}</strong></span>
        <ChevronDown size={16} aria-hidden className="group-open:rotate-180" />
      </summary>
      <div className="mt-1 grid grid-cols-2 gap-1 rounded-xl border border-gray-200 bg-white p-1 shadow-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
        {options.filter(l => l.code !== lang).map(({ code, label }) => {
          const href = paths[code]!;
          if (href === paths[lang]) {
            return <button key={code} type="button" lang={code} dir="auto" disabled={!select} className={style + " disabled:opacity-50"} onClick={() => select?.(code)}>{label}</button>;
          }
          return (
            <Link key={code} href={href} hrefLang={code} lang={code} dir="auto" prefetch={false}
              onNavigate={select ? () => select(code) : undefined}
              className={options.length === 2 ? style + " col-span-2" : style}>
              {label}
            </Link>
          );
        })}
      </div>
    </details>
  );
}
