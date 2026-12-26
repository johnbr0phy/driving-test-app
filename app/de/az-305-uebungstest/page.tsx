import "@/lib/banks/az305";
import type { Metadata } from "next";
import content from "@/lib/landings/az305.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("az305", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="az305" lang="de" content={c} samples="guest" related />;
}
