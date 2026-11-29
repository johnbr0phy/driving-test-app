import type { Question } from "@/types";
import questions from "@/data/flsurplus-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ flsurplus: questions as Question[] });
