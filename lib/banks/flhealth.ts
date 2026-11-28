import type { Question } from "@/types";
import questions from "@/data/flhealth-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ flhealth: questions as Question[] });
