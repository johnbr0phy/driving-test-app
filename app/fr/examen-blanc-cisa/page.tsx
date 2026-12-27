import "@/lib/banks/cisa";
import type { Metadata } from "next";
import content from "@/lib/landings/cisa.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cisa", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="cisa" lang="fr" content={c} samples="guest" related />;
}
