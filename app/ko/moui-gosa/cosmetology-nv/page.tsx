import "@/lib/banks/states/cosmetology-nv";
import type { Metadata } from "next";
import content from "@/lib/landings/cosmetology-nv.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cosmetology-nv", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="cosmetology-nv" lang="ko" content={c} samples="guest" related />;
}
