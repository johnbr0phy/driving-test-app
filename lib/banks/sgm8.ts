import type { Question } from "@/types";
import questions from "@/data/sgm8-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ sgm8: questions as Question[] });
