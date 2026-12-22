import "@/lib/banks/mblex";
import content from "@/lib/landings/mblex.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("mblex", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="mblex" lang="es" content={content} samples />;
}
