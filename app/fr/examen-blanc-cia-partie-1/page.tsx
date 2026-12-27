import "@/lib/banks/cia1";
import type { Metadata } from "next";
import content from "@/lib/landings/cia1.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cia1", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="cia1" lang="fr" content={c} samples="guest" related />;
}
