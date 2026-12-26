import "@/lib/banks/states/cosmetology-mi";
import type { Metadata } from "next";
import content from "@/lib/landings/cosmetology-mi.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cosmetology-mi", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="cosmetology-mi" lang="ko" content={c} samples="guest" related />;
}
