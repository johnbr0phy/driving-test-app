import "@/lib/banks/cabc";
import content from "@/lib/landings/cabc.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("cabc", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="cabc" lang="es" content={content} samples />;
}
