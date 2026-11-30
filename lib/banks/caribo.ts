import { Question } from "@/types";
import questions from "@/data/caribo-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ caribo: questions as Question[] });
