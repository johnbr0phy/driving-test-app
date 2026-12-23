import "@/lib/banks/cia1";
import content from "@/lib/landings/cia1.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("cia1", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="cia1" lang="es" content={content} samples />;
}
