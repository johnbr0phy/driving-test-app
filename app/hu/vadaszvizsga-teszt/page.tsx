import "@/lib/banks/huvadasz";
import type { Metadata } from "next";
import content from "@/lib/landings/huvadasz.hu.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("huvadasz", "hu", c);

export default function Page() {
  return <TranslatedExamLanding examId="huvadasz" lang="hu" content={c} samples related />;
}
