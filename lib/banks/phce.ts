import { Question } from "@/types";
import phceQuestions from "@/data/civil-engineers-licensure-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Civil Engineering PH bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ phce: phceQuestions as Question[] });
