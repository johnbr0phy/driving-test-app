import "@/lib/banks/gcworkspace";
import type { Metadata } from "next";
import content from "@/lib/landings/gcworkspace.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("gcworkspace", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="gcworkspace" lang="ja" content={c} samples="guest" related />;
}
