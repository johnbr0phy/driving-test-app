import { Question } from "@/types";
import questions from "@/data/adjuster-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ adjuster: questions as Question[] });
