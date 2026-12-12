import { Question } from "@/types";
import ftcegkQuestions from "@/data/ftce-general-knowledge-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FTCE General Knowledge bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ftcegk: ftcegkQuestions as Question[] });
