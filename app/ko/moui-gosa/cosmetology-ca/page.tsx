import "@/lib/banks/states/cosmetology-ca";
import type { Metadata } from "next";
import content from "@/lib/landings/cosmetology-ca.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cosmetology-ca", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="cosmetology-ca" lang="ko" content={c} samples="guest" related />;
}
