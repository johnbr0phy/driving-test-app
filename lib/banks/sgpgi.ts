import type { Question } from "@/types";
import questions from "@/data/sgpgi-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ sgpgi: questions as Question[] });
