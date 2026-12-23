import "@/lib/banks/caab";
import content from "@/lib/landings/caab.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("caab", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="caab" lang="es" content={content} samples />;
}
