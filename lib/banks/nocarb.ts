import type { Question } from "@/types";
import questions from "@/data/nocarb-questions.json";
import questionsEn from "@/data/nocarb-questions_en.json";
import { registerExamBanks } from "@/lib/examData";

// Written in Bokmål, with a British English translation (same ids, categories and keys).
registerExamBanks({ nocarb: questions as Question[] }, { nocarb: { en: questionsEn as Question[] } });
