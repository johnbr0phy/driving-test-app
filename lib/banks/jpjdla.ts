import { Question } from "@/types";
import jpjdlaQuestions from "@/data/jdla-g-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The G検定 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ jpjdla: jpjdlaQuestions as Question[] });
