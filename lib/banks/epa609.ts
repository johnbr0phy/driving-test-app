import es from "@/i18n/epa609/es.json";
import { Question } from "@/types";
import questions from "@/data/epa609-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ epa609: questions as Question[] }, { epa609: { es } });
