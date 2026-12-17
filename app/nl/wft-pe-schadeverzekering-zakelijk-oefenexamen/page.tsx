import "@/lib/banks/nlwftpesz";
import type { Metadata } from "next";
import content from "@/lib/landings/nlwftpesz.nl.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nlwftpesz", "nl", c);

export default function Page() {
  return <TranslatedExamLanding examId="nlwftpesz" lang="nl" content={c} samples related />;
}
