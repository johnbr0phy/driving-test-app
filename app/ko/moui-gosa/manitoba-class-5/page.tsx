import "@/lib/banks/camb";
import type { Metadata } from "next";
import content from "@/lib/landings/camb.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("camb", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="camb" lang="ko" content={c} samples="guest" related />;
}
