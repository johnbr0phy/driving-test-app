import { Question } from "@/types";
import caab6Questions from "@/data/alberta-class-6-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Alberta Class 6 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ caab6: caab6Questions as Question[] });
