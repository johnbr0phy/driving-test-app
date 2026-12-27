import "@/lib/banks/camb";
import type { Metadata } from "next";
import content from "@/lib/landings/camb.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("camb", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="camb" lang="fr" content={c} samples="guest" related />;
}
