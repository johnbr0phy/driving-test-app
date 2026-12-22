import "@/lib/banks/foodhandler";
import content from "@/lib/landings/foodhandler.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("foodhandler", "ko", content);

export default function Page() {
  return <TranslatedExamLanding examId="foodhandler" lang="ko" content={content} samples />;
}
