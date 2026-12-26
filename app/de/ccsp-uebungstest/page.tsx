import "@/lib/banks/ccsp";
import type { Metadata } from "next";
import content from "@/lib/landings/ccsp.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("ccsp", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="ccsp" lang="de" content={c} samples="guest" related />;
}
