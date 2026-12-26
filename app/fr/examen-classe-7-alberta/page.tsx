import "@/lib/banks/caab";
import type { Metadata } from "next";
import content from "@/lib/landings/caab.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("caab", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="caab" lang="fr" content={c} samples="guest" related />;
}
