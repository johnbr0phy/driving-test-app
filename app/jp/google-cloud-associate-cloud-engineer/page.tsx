import "@/lib/banks/gcpace";
import type { Metadata } from "next";
import content from "@/lib/landings/gcpace.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("gcpace", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="gcpace" lang="ja" content={c} samples="guest" related />;
}
