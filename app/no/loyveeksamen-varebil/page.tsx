import "@/lib/banks/nolv";
import type { Metadata } from "next";
import content from "@/lib/landings/nolv.nb.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nolv", "nb", c);

export default function Page() {
  return <TranslatedExamLanding examId="nolv" lang="nb" content={c} samples related />;
}
