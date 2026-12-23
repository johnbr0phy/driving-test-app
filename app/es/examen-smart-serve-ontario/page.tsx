import "@/lib/banks/smartserve";
import content from "@/lib/landings/smartserve.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("smartserve", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="smartserve" lang="es" content={content} samples />;
}
