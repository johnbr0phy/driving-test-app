import { Question } from "@/types";
import fdnys95Questions from "@/data/fdnys95-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ fdnys95: fdnys95Questions as Question[] });
