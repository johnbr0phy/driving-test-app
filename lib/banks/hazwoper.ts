import { Question } from "@/types";
import hazwoperQuestions from "@/data/hazwoper-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The HAZWOPER 40 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ hazwoper: hazwoperQuestions as Question[] });
