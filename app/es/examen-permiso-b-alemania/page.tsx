import "@/lib/banks/detheorie";
import content from "@/lib/landings/detheorie.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("detheorie", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="detheorie" lang="es" content={content} samples />;
}
