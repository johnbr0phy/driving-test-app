import Link from "next/link";
import { Languages } from "lucide-react";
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
  return (
    <div className="relative flex flex-wrap justify-center gap-2 px-6 pt-5">
      {links.map(({ to, href, label }) => (
        <Link key={to} href={href!} hrefLang={to} lang={to} prefetch={false}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-800 hover:underline dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
        >
          <Languages size={16} aria-hidden />
          {label}
        </Link>
      ))}
    </div>
  );
}
