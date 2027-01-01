import { Question } from "@/types";
import mxgtoQuestions from "@/data/mxgto-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Guanajuato tipo A bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ mxgto: mxgtoQuestions as Question[] });
