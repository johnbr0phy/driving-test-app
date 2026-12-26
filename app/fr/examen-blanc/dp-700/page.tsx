import "@/lib/banks/dp700";
import type { Metadata } from "next";
import content from "@/lib/landings/dp700.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("dp700", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="dp700" lang="fr" content={c} samples="guest" related />;
}
