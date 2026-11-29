import { Question } from "@/types";
import questions from "@/data/genaileader-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ genaileader: questions as Question[] });
