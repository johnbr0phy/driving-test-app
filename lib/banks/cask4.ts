import { Question } from "@/types";
import cask4Questions from "@/data/saskatchewan-class-4-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Saskatchewan Class 4 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cask4: cask4Questions as Question[] });
