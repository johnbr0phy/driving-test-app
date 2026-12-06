import { Question } from "@/types";
import accamaQuestions from "@/data/acca-ma-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ACCA MA bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ accama: accamaQuestions as Question[] });
