import "@/lib/banks/cisa";
import type { Metadata } from "next";
import content from "@/lib/landings/cisa.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cisa", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="cisa" lang="de" content={c} samples="guest" related />;
}
