import { Question } from "@/types";
import caab4Questions from "@/data/alberta-class-4-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Alberta Class 4 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ caab4: caab4Questions as Question[] });
