import "@/lib/banks/az305";
import content from "@/lib/landings/az305.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("az305", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="az305" lang="es" content={content} samples />;
}
