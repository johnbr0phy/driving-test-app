import { Question } from "@/types";
import questions from "@/data/kcsa-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ kcsa: questions as Question[] });
