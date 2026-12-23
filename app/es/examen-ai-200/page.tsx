import "@/lib/banks/ai200";
import content from "@/lib/landings/ai200.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("ai200", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="ai200" lang="es" content={content} samples />;
}
