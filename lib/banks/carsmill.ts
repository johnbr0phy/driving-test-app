import { Question } from "@/types";
import carsmillQuestions from "@/data/carsmill-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Red Seal Millwright bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ carsmill: carsmillQuestions as Question[] });
