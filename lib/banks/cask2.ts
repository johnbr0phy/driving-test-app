import { Question } from "@/types";
import cask2Questions from "@/data/saskatchewan-class-2-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Saskatchewan Class 2 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cask2: cask2Questions as Question[] });
