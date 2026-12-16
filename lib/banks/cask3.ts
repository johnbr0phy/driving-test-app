import { Question } from "@/types";
import cask3Questions from "@/data/saskatchewan-class-3-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Saskatchewan Class 3 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cask3: cask3Questions as Question[] });
