import "@/lib/banks/cisa";
import type { Metadata } from "next";
import content from "@/lib/landings/cisa.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cisa", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="cisa" lang="ja" content={c} samples="guest" related />;
}
