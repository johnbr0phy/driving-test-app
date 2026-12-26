import "@/lib/banks/caab";
import type { Metadata } from "next";
import content from "@/lib/landings/caab.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("caab", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="caab" lang="de" content={c} samples="guest" related />;
}
