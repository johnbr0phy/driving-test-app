import type { Question } from "@/types";
import questions from "@/data/mtlptv-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ mtlptv: questions as Question[] });
