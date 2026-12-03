import "@/lib/banks/defisch";
import type { Metadata } from "next";
import content from "@/lib/landings/defisch.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("defisch", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="defisch" lang="de" content={c} samples related />;
}
