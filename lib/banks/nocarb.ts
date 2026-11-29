import type { Question } from "@/types";
import questions from "@/data/nocarb-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ nocarb: questions as Question[] });
