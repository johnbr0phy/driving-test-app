import type { Question } from "@/types";
import nycfoodQuestions from "@/data/nycfood-questions.json";
import es from "@/i18n/nycfood/es.json";
import zh from "@/i18n/nycfood/zh.json";
import ru from "@/i18n/nycfood/ru.json";
import bn from "@/i18n/nycfood/bn.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ nycfood: nycfoodQuestions as Question[] }, {
  nycfood: { es, zh, ru, bn },
});
