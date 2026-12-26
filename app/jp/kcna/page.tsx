import "@/lib/banks/kcna";
import type { Metadata } from "next";
import content from "@/lib/landings/kcna.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("kcna", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="kcna" lang="ja" content={c} samples="guest" related />;
}
