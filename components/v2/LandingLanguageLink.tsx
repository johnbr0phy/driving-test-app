import { landingLanguagePicker } from "@/components/LandingLanguagePicker";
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
  return landingLanguagePicker(lang, {
    en: exam.landingPath,
    es: spanishV2Path(exam),
    ko: koreanV2Path(examId),
    de: germanV2Path(examId),
    ar: arabicV2Path(examId),
    fr: frenchV2Path(examId),
    zh: chineseV2Path(examId),
    ja: japaneseV2Path(examId),
  });
}
