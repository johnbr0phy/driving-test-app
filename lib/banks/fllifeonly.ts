import type { Question } from "@/types";
import questions from "@/data/fllifeonly-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ fllifeonly: questions as Question[] });
