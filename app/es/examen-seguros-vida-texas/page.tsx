import "@/lib/banks/txlifeonly";
import content from "@/lib/landings/txlifeonly.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("txlifeonly", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="txlifeonly" lang="es" content={content} samples />;
}
