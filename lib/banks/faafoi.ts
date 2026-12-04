import { Question } from "@/types";
import faafoiQuestions from "@/data/faa-foi-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FAA FOI bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ faafoi: faafoiQuestions as Question[] });
