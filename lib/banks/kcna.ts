import { Question } from "@/types";
import questions from "@/data/kcna-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ kcna: questions as Question[] });
