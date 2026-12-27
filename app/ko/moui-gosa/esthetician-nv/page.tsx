import "@/lib/banks/states/esthetician-nv";
import type { Metadata } from "next";
import content from "@/lib/landings/esthetician-nv.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("esthetician-nv", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="esthetician-nv" lang="ko" content={c} samples="guest" related />;
}
