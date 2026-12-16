import { Question } from "@/types";
import caab2Questions from "@/data/alberta-class-2-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Alberta Class 2 Bus bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ caab2: caab2Questions as Question[] });
