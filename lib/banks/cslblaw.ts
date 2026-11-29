import type { Question } from "@/types";
import questions from "@/data/cslblaw-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ cslblaw: questions as Question[] });
