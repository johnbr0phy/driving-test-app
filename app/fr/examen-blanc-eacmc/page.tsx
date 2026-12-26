import "@/lib/banks/camccqe";
import type { Metadata } from "next";
import content from "@/lib/landings/camccqe.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("camccqe", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="camccqe" lang="fr" content={c} samples="guest" related />;
}
