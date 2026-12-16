import { Question } from "@/types";
import cask1Questions from "@/data/saskatchewan-class-1-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Saskatchewan Class 1 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cask1: cask1Questions as Question[] });
