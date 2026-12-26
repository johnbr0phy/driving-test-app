import "@/lib/banks/carssheet";
import type { Metadata } from "next";
import content from "@/lib/landings/carssheet.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("carssheet", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="carssheet" lang="fr" content={c} samples="guest" related />;
}
