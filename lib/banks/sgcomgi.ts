import type { Question } from "@/types";
import questions from "@/data/sgcomgi-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ sgcomgi: questions as Question[] });
