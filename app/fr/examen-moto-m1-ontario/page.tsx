import "@/lib/banks/cam1";
import type { Metadata } from "next";
import content from "@/lib/landings/cam1.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cam1", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="cam1" lang="fr" content={c} samples="guest" related />;
}
