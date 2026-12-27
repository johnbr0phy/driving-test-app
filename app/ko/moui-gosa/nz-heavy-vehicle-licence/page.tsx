import "@/lib/banks/nzheavy";
import type { Metadata } from "next";
import content from "@/lib/landings/nzheavy.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nzheavy", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="nzheavy" lang="ko" content={c} samples="guest" related />;
}
