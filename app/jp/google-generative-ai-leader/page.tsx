import "@/lib/banks/genaileader";
import type { Metadata } from "next";
import content from "@/lib/landings/genaileader.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("genaileader", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="genaileader" lang="ja" content={c} samples="guest" related />;
}
