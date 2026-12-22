import "@/lib/banks/epa609";
import content from "@/lib/landings/epa609.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("epa609", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="epa609" lang="es" content={content} samples />;
}
