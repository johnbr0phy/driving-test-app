import { Question } from "@/types";
import nycfoodQuestions from "@/data/nycfood-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NYC Food Protection bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nycfood: nycfoodQuestions as Question[] });
