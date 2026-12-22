import { Question } from "@/types";
import cabc4Questions from "@/data/bc-class-4-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The BC Class 4 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cabc4: cabc4Questions as Question[] });
