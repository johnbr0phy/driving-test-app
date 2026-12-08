import "@/lib/banks/nomc";
import type { Metadata } from "next";
import content from "@/lib/landings/nomc.nb.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nomc", "nb", c);

export default function Page() {
  return <TranslatedExamLanding examId="nomc" lang="nb" content={c} samples related />;
}
