import "@/lib/banks/cahambasic";
import type { Metadata } from "next";
import content from "@/lib/landings/cahambasic.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cahambasic", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="cahambasic" lang="fr" content={c} samples="guest" related />;
}
