import { Question } from "@/types";
import comlex2ceQuestions from "@/data/osteopathic-clinical-knowledge-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Osteopathic Level 2-CE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ comlex2ce: comlex2ceQuestions as Question[] });
