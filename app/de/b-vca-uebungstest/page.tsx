import "@/lib/banks/nlvca";
import type { Metadata } from "next";
import content from "@/lib/landings/nlvca.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nlvca", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="nlvca" lang="de" content={c} samples="guest" related />;
}
