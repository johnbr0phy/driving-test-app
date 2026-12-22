import "@/lib/banks/nycfood";
import content from "@/lib/landings/nycfood.ru.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("nycfood", "ru", content);

export default function Page() {
  return <TranslatedExamLanding examId="nycfood" lang="ru" content={content} samples />;
}
