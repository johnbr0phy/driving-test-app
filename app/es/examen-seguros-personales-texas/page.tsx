import "@/lib/banks/txpersonal";
import content from "@/lib/landings/txpersonal.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("txpersonal", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="txpersonal" lang="es" content={content} samples />;
}
