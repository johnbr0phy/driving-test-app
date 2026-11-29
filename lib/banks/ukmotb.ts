import type { Question } from "@/types";
import questions from "@/data/ukmotb-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ ukmotb: questions as Question[] });
