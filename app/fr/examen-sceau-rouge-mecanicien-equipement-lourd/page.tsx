import "@/lib/banks/carshdet";
import type { Metadata } from "next";
import content from "@/lib/landings/carshdet.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("carshdet", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="carshdet" lang="fr" content={c} samples="guest" related />;
}
