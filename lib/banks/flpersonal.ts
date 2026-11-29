import type { Question } from "@/types";
import questions from "@/data/flpersonal-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ flpersonal: questions as Question[] });
