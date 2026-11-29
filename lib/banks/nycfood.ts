import { Question } from "@/types";
import questions from "@/data/nycfood-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ nycfood: questions as Question[] });
