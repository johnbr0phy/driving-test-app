import type { Question } from "@/types";
import questions from "@/data/nyctlc-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ nyctlc: questions as Question[] });
