import "@/lib/banks/caairbrake";
import type { Metadata } from "next";
import content from "@/lib/landings/caairbrake.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("caairbrake", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="caairbrake" lang="fr" content={c} samples="guest" related />;
}
