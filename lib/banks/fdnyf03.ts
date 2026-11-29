import { Question } from "@/types";
import fdnyf03Questions from "@/data/fdnyf03-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ fdnyf03: fdnyf03Questions as Question[] });
