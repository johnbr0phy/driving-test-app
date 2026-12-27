import "@/lib/banks/aunsw";
import type { Metadata } from "next";
import content from "@/lib/landings/aunsw.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("aunsw", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="aunsw" lang="ko" content={c} samples="guest" related />;
}
