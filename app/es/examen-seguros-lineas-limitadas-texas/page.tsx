import "@/lib/banks/txlimited";
import content from "@/lib/landings/txlimited.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("txlimited", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="txlimited" lang="es" content={content} samples />;
}
