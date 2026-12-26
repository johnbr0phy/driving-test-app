import "@/lib/banks/states/nailtech-nv";
import type { Metadata } from "next";
import content from "@/lib/landings/nailtech-nv.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nailtech-nv", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="nailtech-nv" lang="ko" content={c} samples="guest" related />;
}
