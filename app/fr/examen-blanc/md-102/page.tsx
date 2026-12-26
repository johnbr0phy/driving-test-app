import "@/lib/banks/md102";
import type { Metadata } from "next";
import content from "@/lib/landings/md102.fr.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("md102", "fr", c);

export default function Page() {
  return <TranslatedExamLanding examId="md102" lang="fr" content={c} samples="guest" related />;
}
