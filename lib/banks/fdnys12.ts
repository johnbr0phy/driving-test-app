import { Question } from "@/types";
import fdnys12Questions from "@/data/fdnys12-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ fdnys12: fdnys12Questions as Question[] });
