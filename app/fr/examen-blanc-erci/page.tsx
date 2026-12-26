import "@/lib/banks/cacire";
import type { Metadata } from "next";
import content from "@/lib/landings/cacire.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cacire", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="cacire" lang="fr" content={c} samples="guest" related />;
}
