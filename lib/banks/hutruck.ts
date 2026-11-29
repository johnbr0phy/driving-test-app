import type { Question } from "@/types";
import questions from "@/data/hutruck-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ hutruck: questions as Question[] });
