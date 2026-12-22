import "@/lib/banks/fllifeonly";
import content from "@/lib/landings/fllifeonly.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("fllifeonly", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="fllifeonly" lang="es" content={content} samples />;
}
