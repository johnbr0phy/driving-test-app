import "@/lib/banks/caqc";
import content from "@/lib/landings/caqc.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("caqc", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="caqc" lang="es" content={content} samples />;
}
