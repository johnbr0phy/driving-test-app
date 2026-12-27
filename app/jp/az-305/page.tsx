import "@/lib/banks/az305";
import type { Metadata } from "next";
import content from "@/lib/landings/az305.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("az305", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="az305" lang="ja" content={c} samples="guest" related />;
}
