import "@/lib/banks/nobat";
import type { Metadata } from "next";
import content from "@/lib/landings/nobat.nb.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nobat", "nb", c);

export default function Page() {
  return <TranslatedExamLanding examId="nobat" lang="nb" content={c} samples related />;
}
