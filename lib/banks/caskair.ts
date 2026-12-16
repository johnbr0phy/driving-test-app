import { Question } from "@/types";
import caskairQuestions from "@/data/saskatchewan-air-brake-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Saskatchewan Air Brake A bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ caskair: caskairQuestions as Question[] });
