import "@/lib/banks/attheorie";
import type { Metadata } from "next";
import content from "@/lib/landings/attheorie.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("attheorie", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="attheorie" lang="de" content={c} samples related />;
}
