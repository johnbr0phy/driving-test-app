import "@/lib/banks/huhorgasz";
import type { Metadata } from "next";
import content from "@/lib/landings/huhorgasz.hu.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("huhorgasz", "hu", c);

export default function Page() {
  return <TranslatedExamLanding examId="huhorgasz" lang="hu" content={c} samples related />;
}
