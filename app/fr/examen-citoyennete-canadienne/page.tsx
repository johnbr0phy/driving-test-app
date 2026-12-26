import "@/lib/banks/cacit";
import type { Metadata } from "next";
import content from "@/lib/landings/cacit.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cacit", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="cacit" lang="fr" content={c} samples="guest" related />;
}
