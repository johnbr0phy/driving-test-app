import "@/lib/banks/flhealth";
import content from "@/lib/landings/flhealth.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("flhealth", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="flhealth" lang="es" content={content} samples />;
}
