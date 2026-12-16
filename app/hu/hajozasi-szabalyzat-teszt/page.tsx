import "@/lib/banks/huhajo";
import type { Metadata } from "next";
import content from "@/lib/landings/huhajo.hu.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("huhajo", "hu", c);

export default function Page() {
  return <TranslatedExamLanding examId="huhajo" lang="hu" content={c} samples related />;
}
