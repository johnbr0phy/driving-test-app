import "@/lib/banks/cisa";
import content from "@/lib/landings/cisa.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("cisa", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="cisa" lang="es" content={content} samples />;
}
