import "@/lib/banks/nlwftsp";
import type { Metadata } from "next";
import content from "@/lib/landings/nlwftsp.nl.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nlwftsp", "nl", c);

export default function Page() {
  return <TranslatedExamLanding examId="nlwftsp" lang="nl" content={c} samples related />;
}
