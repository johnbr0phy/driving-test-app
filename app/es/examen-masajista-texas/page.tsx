import "@/lib/banks/txmassage";
import content from "@/lib/landings/txmassage.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("txmassage", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="txmassage" lang="es" content={content} samples />;
}
