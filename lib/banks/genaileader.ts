import ja from "@/i18n/genaileader/ja.json";
import es from "@/i18n/genaileader/es.json";
import { Question } from "@/types";
import questions from "@/data/genaileader-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ genaileader: questions as Question[] }, { genaileader: { es, ja } });
