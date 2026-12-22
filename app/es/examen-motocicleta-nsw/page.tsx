import "@/lib/banks/aumotonsw";
import content from "@/lib/landings/aumotonsw.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("aumotonsw", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="aumotonsw" lang="es" content={content} samples />;
}
