import "@/lib/banks/ncle";
import content from "@/lib/landings/ncle.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("ncle", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="ncle" lang="es" content={content} samples />;
}
