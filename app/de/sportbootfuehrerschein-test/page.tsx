import "@/lib/banks/desbf";
import type { Metadata } from "next";
import content from "@/lib/landings/desbf.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("desbf", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="desbf" lang="de" content={c} samples related />;
}
