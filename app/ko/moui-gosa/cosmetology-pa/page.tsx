import "@/lib/banks/states/cosmetology-pa";
import type { Metadata } from "next";
import content from "@/lib/landings/cosmetology-pa.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cosmetology-pa", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="cosmetology-pa" lang="ko" content={c} samples="guest" related />;
}
