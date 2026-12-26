import "@/lib/banks/nscacpt";
import type { Metadata } from "next";
import content from "@/lib/landings/nscacpt.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nscacpt", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="nscacpt" lang="ja" content={c} samples="guest" related />;
}
