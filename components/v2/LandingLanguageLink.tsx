import Link from "next/link";
import { Languages } from "lucide-react";
import { getExamV2 } from "@/lib/v2/registry";
import { spanishV2Path } from "@/lib/v2/spanishLandings";

export function LandingLanguageLink({ examId, lang }: { examId: string; lang: "es" | "en" }) {
  const exam = getExamV2(examId);
  const target = lang === "en" ? spanishV2Path(exam) : exam.landingPath;
  if (!target) return null;
  const to = lang === "en" ? "es" : "en";
  return (
    <div className="relative flex justify-center px-6 pt-5">
      <Link
        href={target} hrefLang={to} lang={to} prefetch={false}
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-800 hover:underline dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
      >
        <Languages size={16} aria-hidden />
        {to === "es" ? "Practicar en español" : "Practice in English"}
      </Link>
    </div>
  );
}
