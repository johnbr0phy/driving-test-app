import Link from "next/link";
import { createT, TEST_LANGUAGES } from "@/i18n";
import { ChevronDown, Languages } from "lucide-react";
import { getExamV2 } from "@/lib/v2/registry";
import { koreanV2Path } from "@/lib/v2/koreanLandings";
import { japaneseV2Path } from "@/lib/v2/japaneseLandings";
import { arabicV2Path } from "@/lib/v2/arabicLandings";
import { frenchV2Path } from "@/lib/v2/frenchLandings";
import { germanV2Path } from "@/lib/v2/germanLandings";
import { chineseV2Path } from "@/lib/v2/chineseLandings";
import { spanishV2Path } from "@/lib/v2/spanishLandings";

export function LandingLanguageLink({ examId, lang }: { examId: string; lang: "es" | "en" | "fr" | "zh" | "ko" | "ja" | "de" | "ar" }) {
  const exam = getExamV2(examId);
  const links = [
    { to: "en", href: exam.landingPath, label: "Practice in English" },
    { to: "es", href: spanishV2Path(exam), label: "Practicar en español" },
    { to: "ko", href: koreanV2Path(examId), label: "한국어로 연습하기" },
    { to: "de", href: germanV2Path(examId), label: "Auf Deutsch üben" },
    { to: "ar", href: arabicV2Path(examId), label: "تدرب بالعربية" },
    { to: "fr", href: frenchV2Path(examId), label: "S'entraîner en français" },
    { to: "zh", href: chineseV2Path(examId), label: "用简体中文练习" },
    { to: "ja", href: japaneseV2Path(examId), label: "日本語で練習する" },
  ].filter(item => item.to !== lang && item.href);
  if (!links.length) return null;
  // Keep one alternative a direct link. For larger sets, the URL identifies
  // the current exam language, independently of country and site preferences.
  if (links.length === 1) {
    const { to, href, label } = links[0];
    return (
      <div className="relative flex justify-center px-6 pt-5">
        <Link href={href!} hrefLang={to} lang={to} dir="auto" prefetch={false}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-800 hover:underline dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
        >
          <Languages size={16} aria-hidden />
          {label}
        </Link>
      </div>
    );
  }
  const prompt = lang === "ar" ? "لغة الأسئلة" : createT(lang)("languageChoice.questionsIn");
  const name = (code: string) => TEST_LANGUAGES.find(l => l.code === code)?.label ?? code;
  return (
    <details lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="group relative mx-auto max-w-sm px-4 pt-3 text-sm text-gray-800 dark:text-gray-100">
      <summary className="mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center justify-center gap-2 rounded-lg px-3 hover:bg-white/60 focus-visible:ring-2 focus-visible:ring-brand dark:hover:bg-gray-800 [&::-webkit-details-marker]:hidden">
        <Languages size={17} aria-hidden />
        <span>{prompt} <strong className="font-semibold">{name(lang)}</strong></span>
        <ChevronDown size={16} aria-hidden className="group-open:rotate-180" />
      </summary>
      <div className="mt-1 grid grid-cols-2 gap-1 rounded-xl border border-gray-200 bg-white p-1 shadow-sm dark:border-gray-700 dark:bg-gray-900">
        {links.map(({ to, href }) => (
          <Link key={to} href={href!} hrefLang={to} lang={to} dir="auto" prefetch={false}
            className="flex min-h-11 items-center justify-center rounded-lg px-2 font-medium hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-brand dark:hover:bg-gray-800"
          >
            {name(to)}
          </Link>
        ))}
      </div>
    </details>
  );
}
