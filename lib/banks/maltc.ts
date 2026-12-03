import { Question } from "@/types";
import maltcQuestions from "@/data/massachusetts-ltc-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Massachusetts LTC Safety Course bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ maltc: maltcQuestions as Question[] });
