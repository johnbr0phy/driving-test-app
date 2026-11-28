import "@/lib/banks/nocarb";
import type { Metadata } from "next";
import content from "@/lib/landings/nocarb.nb.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nocarb", "nb", c);

export default function Page() {
  return <TranslatedExamLanding examId="nocarb" lang="nb" content={c} samples related />;
}
