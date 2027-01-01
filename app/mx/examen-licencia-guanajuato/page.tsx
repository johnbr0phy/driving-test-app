import "@/lib/banks/mxgto";
import type { Metadata } from "next";
import content from "@/lib/landings/mxgto.es.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("mxgto", "es", c);

export default function Page() {
  return <TranslatedExamLanding examId="mxgto" lang="es" content={c} samples related />;
}
