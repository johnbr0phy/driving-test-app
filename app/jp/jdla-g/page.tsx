import "@/lib/banks/jpjdla";
import type { Metadata } from "next";
import content from "@/lib/landings/jpjdla.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("jpjdla", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="jpjdla" lang="ja" content={c} samples related />;
}
