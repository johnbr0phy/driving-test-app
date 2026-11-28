import { Question } from "@/types";
import questions from "@/data/ukwolvph-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ ukwolvph: questions as Question[] });
