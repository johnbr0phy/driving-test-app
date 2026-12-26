import "@/lib/banks/ai200";
import type { Metadata } from "next";
import content from "@/lib/landings/ai200.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("ai200", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="ai200" lang="fr" content={c} samples="guest" related />;
}
