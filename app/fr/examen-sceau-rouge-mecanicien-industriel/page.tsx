import "@/lib/banks/carsmill";
import type { Metadata } from "next";
import content from "@/lib/landings/carsmill.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("carsmill", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="carsmill" lang="fr" content={c} samples="guest" related />;
}
